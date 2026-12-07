// Weather forecast for farmers: Open-Meteo forecast + geocoding (free, no API key).
// Keep this file free of runtime imports so scripts/check_weather.ts can run it with plain node.

export type RainLevel = 'none' | 'light' | 'moderate' | 'heavy';

export interface HourForecast {
  time: string; // Sri Lanka local time, 'YYYY-MM-DDTHH:MM'
  temp: number;
  prob: number; // chance of rain, %
  mm: number; // rain in this hour
  code: number; // WMO weather code
  wind: number; // km/h
}

export interface DayForecast {
  date: string; // 'YYYY-MM-DD'
  code: number;
  tMax: number;
  tMin: number;
  mm: number;
  prob: number;
  wind: number;
}

export interface Forecast {
  hours: HourForecast[];
  days: DayForecast[];
}

export interface RainWindow {
  start: string; // time of the first rain hour
  end: string; // time of the last rain hour (rain lasts until end + 1 hour)
  totalMm: number;
  maxProb: number;
  level: Exclude<RainLevel, 'none'>;
  thunder: boolean;
}

export interface WeatherPlace {
  name: string; // empty for a GPS fix with no place name
  lat: number;
  lon: number;
  source: 'gps' | 'search';
}

const LEVEL_ORDER: RainLevel[] = ['none', 'light', 'moderate', 'heavy'];

export const isThunder = (code: number) => code >= 95;

// Hourly bands (WMO): light < 2.5 mm/h, moderate 2.5-7.6 mm/h, heavy > 7.6 mm/h
export function rainLevel(mm: number): RainLevel {
  if (mm < 0.5) return 'none';
  if (mm > 7.6) return 'heavy';
  if (mm >= 2.5) return 'moderate';
  return 'light';
}

// Daily totals (Sri Lanka Met Dept. calls 50 mm+ a day heavy)
export function dailyRainLevel(mm: number, prob: number): RainLevel {
  if (prob < 40 && mm < 1) return 'none';
  if (mm >= 50) return 'heavy';
  if (mm >= 10) return 'moderate';
  return 'light';
}

// Rain codes: 61-67 rain, 80-82 showers (51-57 drizzle alone is not enough)
const isRainCode = (code: number) => (code >= 61 && code <= 67) || (code >= 80 && code <= 82);

// Judged on expected rain, not chance: in the monsoon the chance stays 50-100% for days,
// which would turn the whole week into one "rain" block.
export const isRainHour = (h: HourForecast) => h.mm >= 0.5 || isRainCode(h.code) || isThunder(h.code);

// Not a rain hour, but a good chance of a shower
export const isPossibleRain = (h: HourForecast) => !isRainHour(h) && h.prob >= 50;

// Rain spells this many dry hours apart are reported as one window
const MAX_DRY_GAP = 1;

// Join rain hours into "from this hour to this hour" windows.
// Expects consecutive hourly entries, as Open-Meteo returns them.
export function findRainWindows(hours: HourForecast[]): RainWindow[] {
  const windows: RainWindow[] = [];
  let current: RainWindow | null = null;
  let dryHours = 0;
  for (const h of hours) {
    if (!isRainHour(h)) {
      dryHours++;
      if (dryHours > MAX_DRY_GAP) current = null;
      continue;
    }
    dryHours = 0;
    const level = rainLevel(h.mm);
    const hourLevel = level === 'none' ? 'light' : level;
    if (!current) {
      current = { start: h.time, end: h.time, totalMm: 0, maxProb: 0, level: hourLevel, thunder: false };
      windows.push(current);
    }
    current.end = h.time;
    current.totalMm = Math.round((current.totalMm + h.mm) * 10) / 10;
    current.maxProb = Math.max(current.maxProb, h.prob);
    if (LEVEL_ORDER.indexOf(hourLevel) > LEVEL_ORDER.indexOf(current.level)) current.level = hourLevel;
    current.thunder = current.thunder || isThunder(h.code);
  }
  return windows;
}

// WMO weather code -> emoji + translation key
export function weatherVisual(code: number, night = false): { emoji: string; key: string } {
  if (code === 0) return { emoji: night ? '🌙' : '☀️', key: 'w_clear' };
  if (code <= 2) return { emoji: night ? '🌙' : '⛅', key: 'w_partly' };
  if (code === 45 || code === 48) return { emoji: '🌫️', key: 'w_fog' };
  if (code >= 51 && code <= 57) return { emoji: '🌦️', key: 'w_drizzle' };
  if (code === 65 || code === 82) return { emoji: '🌧️', key: 'w_heavy_rain' };
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 81)) return { emoji: '🌧️', key: 'w_rain' };
  if (isThunder(code)) return { emoji: '⛈️', key: 'w_thunder' };
  return { emoji: '☁️', key: 'w_cloudy' };
}

// Sri Lanka is UTC+05:30 all year (no daylight saving)
export const toDate = (localTime: string) =>
  new Date(localTime.length === 10 ? `${localTime}T00:00:00+05:30` : `${localTime}:00+05:30`);

// Current Sri Lanka hour as 'YYYY-MM-DDTHH', comparable with HourForecast.time.slice(0, 13)
export const colomboHourKey = (now = Date.now()) =>
  new Date(now + 5.5 * 3600_000).toISOString().slice(0, 13);

export async function fetchForecast(lat: number, lon: number): Promise<Forecast> {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    hourly: 'temperature_2m,precipitation_probability,precipitation,weather_code,wind_speed_10m',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max',
    timezone: 'Asia/Colombo',
    forecast_days: '10'
  });
  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
  if (!res.ok) throw new Error(`Forecast request failed: ${res.status}`);
  const { hourly: h, daily: d } = await res.json();

  return {
    hours: (h.time as string[]).map((time, i) => ({
      time,
      temp: Math.round(h.temperature_2m[i] ?? 0),
      prob: h.precipitation_probability[i] ?? 0,
      mm: h.precipitation[i] ?? 0,
      code: h.weather_code[i] ?? 0,
      wind: Math.round(h.wind_speed_10m[i] ?? 0)
    })),
    days: (d.time as string[]).map((date, i) => ({
      date,
      code: d.weather_code[i] ?? 0,
      tMax: Math.round(d.temperature_2m_max[i] ?? 0),
      tMin: Math.round(d.temperature_2m_min[i] ?? 0),
      mm: Math.round((d.precipitation_sum[i] ?? 0) * 10) / 10,
      prob: d.precipitation_probability_max[i] ?? 0,
      wind: Math.round(d.wind_speed_10m_max[i] ?? 0)
    }))
  };
}

// Open-Meteo geocoding only matches English / Latin-script place names
export async function searchPlaces(query: string): Promise<WeatherPlace[]> {
  const params = new URLSearchParams({ name: query, count: '8', language: 'en', countryCode: 'LK' });
  const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`);
  if (!res.ok) throw new Error(`Place search failed: ${res.status}`);
  const { results = [] } = await res.json();
  return results.map((r: { name: string; admin1?: string; latitude: number; longitude: number }) => ({
    name: [r.name, r.admin1].filter(Boolean).join(', '),
    lat: r.latitude,
    lon: r.longitude,
    source: 'search' as const
  }));
}

export async function reverseGeocode(lat: number, lon: number): Promise<string | null> {
  const res = await fetch(
    `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
  );
  if (!res.ok) return null;
  const j = await res.json();
  return j.locality || j.city || j.principalSubdivision || null;
}

// Rejects with a GeolocationPositionError-like { code } (1 = permission denied)
export function getPreciseLocation(): Promise<{ lat: number; lon: number }> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject({ code: 2 });
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      reject,
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  });
}

const PLACE_KEY = 'weather_location';

export function loadPlace(): WeatherPlace | null {
  try {
    const raw = localStorage.getItem(PLACE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function savePlace(place: WeatherPlace) {
  try {
    localStorage.setItem(PLACE_KEY, JSON.stringify(place));
  } catch {
    // Private mode / blocked storage: the place is just not remembered
  }
}
