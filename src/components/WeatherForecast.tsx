import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Language } from '../types';
import { t } from '../utils/translations';
import {
  Forecast,
  HourForecast,
  RainLevel,
  RainWindow,
  WeatherPlace,
  colomboHourKey,
  dailyRainLevel,
  fetchForecast,
  findRainWindows,
  getPreciseLocation,
  isPossibleRain,
  isRainHour,
  isThunder,
  loadPlace,
  rainLevel,
  reverseGeocode,
  savePlace,
  searchPlaces,
  toDate,
  weatherVisual
} from '../utils/weather';
import { AlertTriangle, LocateFixed, MapPin, RefreshCw, Search } from 'lucide-react';

interface WeatherForecastProps {
  language: Language;
  isAccessibilityMode: boolean;
}

const LOCALES: Record<Language, string> = { si: 'si-LK', en: 'en-LK', ta: 'ta-LK' };
const DAY_TAB_KEYS = ['weather_today', 'weather_tomorrow', 'weather_day_after'];

const LEVEL_BADGE: Record<RainLevel, string> = {
  none: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300',
  light: 'bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-200',
  moderate: 'bg-blue-200 text-blue-900 dark:bg-blue-800/70 dark:text-blue-100',
  heavy: 'bg-blue-700 text-white dark:bg-blue-600'
};

const fmt = (date: Date, lang: Language, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(LOCALES[lang], { timeZone: 'Asia/Colombo', ...opts }).format(date);

const hourLabel = (time: string, lang: Language, addHours = 0) =>
  fmt(new Date(toDate(time).getTime() + addHours * 3600_000), lang, { hour: 'numeric', hour12: true });

const isNightHour = (time: string) => {
  const hh = Number(time.slice(11, 13));
  return hh < 6 || hh >= 18;
};

export const WeatherForecast: React.FC<WeatherForecastProps> = ({ language, isAccessibilityMode }) => {
  const [place, setPlace] = useState<WeatherPlace | null>(loadPlace);
  const [forecast, setForecast] = useState<Forecast | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<'weather_loc_denied' | 'weather_loc_unavailable' | null>(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<WeatherPlace[] | null>(null);
  const [dayTab, setDayTab] = useState(0);
  const requestId = useRef(0);

  const big = isAccessibilityMode;

  const load = async (p: WeatherPlace) => {
    const id = ++requestId.current;
    setIsLoading(true);
    setHasError(false);
    try {
      const data = await fetchForecast(p.lat, p.lon);
      if (id !== requestId.current) return; // a newer place was picked meanwhile
      setForecast(data);
      setUpdatedAt(new Date());
    } catch (e) {
      console.warn('Could not load weather forecast', e);
      if (id === requestId.current) setHasError(true);
    } finally {
      if (id === requestId.current) setIsLoading(false);
    }
  };

  const choosePlace = (p: WeatherPlace) => {
    setPlace(p);
    savePlace(p);
    setQuery('');
    setResults(null);
    setDayTab(0);
    load(p);
  };

  const locate = async () => {
    setIsLocating(true);
    setLocationError(null);
    try {
      const { lat, lon } = await getPreciseLocation();
      const name = await reverseGeocode(lat, lon).catch(() => null);
      choosePlace({ name: name ?? '', lat, lon, source: 'gps' });
    } catch (e) {
      setLocationError((e as { code?: number })?.code === 1 ? 'weather_loc_denied' : 'weather_loc_unavailable');
      if (place) load(place);
    } finally {
      setIsLocating(false);
    }
  };

  // GPS users get a fresh fix on every visit; a searched place is reused as-is
  useEffect(() => {
    if (!place || place.source === 'gps') locate();
    else load(place);
  }, []);

  // Place search, debounced
  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setResults(null);
      return;
    }
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const found = await searchPlaces(q);
        if (!cancelled) setResults(found);
      } catch {
        if (!cancelled) setResults([]);
      }
    }, 300);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  const nowKey = colomboHourKey();
  const days = forecast?.days ?? [];

  const hoursForDay = (i: number): HourForecast[] =>
    !forecast || !days[i]
      ? []
      : forecast.hours.filter((h) => h.time.startsWith(days[i].date) && (i > 0 || h.time.slice(0, 13) >= nowKey));

  const rainWindows = useMemo(
    () => (forecast ? findRainWindows(forecast.hours.filter((h) => h.time.slice(0, 13) >= nowKey).slice(0, 72)) : []),
    [forecast, nowKey]
  );

  const dayName = (date: string) => {
    const i = days.findIndex((d) => d.date === date);
    return i >= 0 && i < 3 ? t(DAY_TAB_KEYS[i], language) : fmt(toDate(date), language, { weekday: 'long' });
  };

  const windowText = (w: RainWindow) => {
    const startDay = dayName(w.start.slice(0, 10));
    const endDay = dayName(w.end.slice(0, 10));
    const from = hourLabel(w.start, language);
    const to = hourLabel(w.end, language, 1);
    return startDay === endDay ? `${startDay} ${from} – ${to}` : `${startDay} ${from} – ${endDay} ${to}`;
  };

  const placeName = place ? place.name || t('weather_my_location', language) : null;

  return (
    <section className="space-y-5 font-sinhala">
      {/* Title + location */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className={`${big ? 'text-2xl' : 'text-xl'} font-black text-slate-900 dark:text-white`}>
            🌦️ {t('weather_title', language)}
          </h2>
          {updatedAt && (
            <button
              onClick={() => place && load(place)}
              disabled={isLoading}
              className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 hover:text-emerald-600"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              {t('weather_updated', language)}: {fmt(updatedAt, language, { hour: 'numeric', minute: '2-digit', hour12: true })}
            </button>
          )}
        </div>

        {placeName && (
          <div className={`flex items-center gap-2 ${big ? 'text-xl' : 'text-lg'} font-bold text-emerald-800 dark:text-emerald-300`}>
            <MapPin className="w-5 h-5 shrink-0" />
            <span className="truncate">{placeName}</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-2">
          <button
            onClick={locate}
            disabled={isLocating}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white font-bold text-sm rounded-2xl shadow transition-colors"
          >
            <LocateFixed className={`w-4 h-4 ${isLocating ? 'animate-pulse' : ''}`} />
            {isLocating ? t('weather_locating', language) : t('weather_use_location', language)}
          </button>

          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('weather_search_placeholder', language)}
              aria-label={t('weather_search_placeholder', language)}
              className="w-full pl-9 pr-3 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {results && (
              <ul className="absolute z-30 mt-1 w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl max-h-72 overflow-y-auto py-1">
                {results.length === 0 && (
                  <li className="px-4 py-2 text-sm text-slate-500">{t('weather_no_results', language)}</li>
                )}
                {results.map((r) => (
                  <li key={`${r.lat},${r.lon}`}>
                    <button
                      onClick={() => choosePlace(r)}
                      className="w-full text-left px-4 py-2.5 text-sm text-slate-800 dark:text-slate-100 hover:bg-emerald-50 dark:hover:bg-emerald-900/40 flex items-center gap-2"
                    >
                      <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                      {r.name}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          {t('weather_location_privacy', language)} <a href="#privacy" className="underline">{t('footer_privacy', language)}</a>
        </p>

        {locationError && (
          <p className="flex items-start gap-2 text-sm text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 rounded-2xl px-3 py-2">
            <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
            {t(locationError, language)}
          </p>
        )}
        {!place && !isLocating && !locationError && (
          <p className="text-sm text-slate-500">{t('weather_pick_place', language)}</p>
        )}
      </div>

      {isLoading && !forecast && (
        <p className="text-center text-slate-500 py-10">{t('weather_loading', language)}</p>
      )}

      {hasError && (
        <div className="flex flex-wrap items-center justify-between gap-3 bg-red-50 dark:bg-red-950/40 border border-red-300 dark:border-red-800 text-red-800 dark:text-red-200 rounded-2xl px-4 py-3">
          <span className="font-bold">{t('weather_error', language)}</span>
          <button
            onClick={() => place && load(place)}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-bold rounded-xl"
          >
            {t('weather_retry', language)}
          </button>
        </div>
      )}

      {forecast && (
        <>
          {/* Rain alert: the most important thing on the page */}
          {rainWindows.length > 0 ? (
            <div className="rounded-3xl border-2 border-blue-500 bg-blue-50 dark:bg-blue-950/50 p-4 shadow-sm" role="alert">
              <h3 className={`${big ? 'text-xl' : 'text-lg'} font-black text-blue-900 dark:text-blue-100 mb-3`}>
                🌧️ {t('weather_rain_alert_title', language)}
              </h3>
              <ul className="space-y-2">
                {rainWindows.map((w) => (
                  <li
                    key={w.start}
                    className={`bg-white dark:bg-slate-900 rounded-2xl px-3 py-2.5 border-l-8 ${
                      w.thunder ? 'border-red-500' : 'border-blue-500'
                    }`}
                  >
                    <div className={`${big ? 'text-xl' : 'text-base'} font-black text-slate-900 dark:text-white`}>
                      {w.thunder ? '⛈️' : '🌧️'} {windowText(w)}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 mt-1 text-sm">
                      <span className={`px-2 py-0.5 rounded-full font-bold ${LEVEL_BADGE[w.level]}`}>
                        {t(`rain_${w.level}`, language)}
                      </span>
                      {w.thunder && (
                        <span className="px-2 py-0.5 rounded-full font-bold bg-red-100 text-red-800 dark:bg-red-900/60 dark:text-red-200">
                          ⚡ {t('weather_thunder_warn', language)}
                        </span>
                      )}
                      <span className="text-slate-600 dark:text-slate-300">
                        💧 {w.maxProb}% · {w.totalMm} mm
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="rounded-3xl border-2 border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 p-4">
              <h3 className={`${big ? 'text-xl' : 'text-lg'} font-black text-emerald-900 dark:text-emerald-100`}>
                ☀️ {t('weather_no_rain', language)}
              </h3>
            </div>
          )}

          {/* Hour by hour: today / tomorrow / day after */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm">
            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-3">🕐 {t('weather_hourly_title', language)}</h3>
            <div className="grid grid-cols-3 gap-2 mb-4" role="tablist">
              {DAY_TAB_KEYS.map((key, i) => {
                const hasRain = hoursForDay(i).some(isRainHour);
                return (
                  <button
                    key={key}
                    role="tab"
                    aria-selected={dayTab === i}
                    onClick={() => setDayTab(i)}
                    className={`px-2 py-2.5 rounded-2xl text-sm font-bold border-2 transition-colors ${
                      dayTab === i
                        ? 'bg-emerald-700 border-emerald-700 text-white'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {t(key, language)} {hasRain && '🌧️'}
                    {days[i] && (
                      <span className="block text-[11px] font-medium opacity-80">
                        {fmt(toDate(days[i].date), language, { day: 'numeric', month: 'short' })}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
              {hoursForDay(dayTab).map((h) => {
                const rain = isRainHour(h);
                const level = rainLevel(h.mm);
                const visual = weatherVisual(h.code, isNightHour(h.time));
                return (
                  <div
                    key={h.time}
                    title={t(visual.key, language)}
                    className={`${big ? 'w-24' : 'w-20'} shrink-0 rounded-2xl p-2 text-center ${
                      rain
                        ? `bg-sky-100 dark:bg-sky-950/60 border-2 ${isThunder(h.code) ? 'border-red-500' : 'border-blue-500'}`
                        : isPossibleRain(h)
                          ? 'bg-sky-50 dark:bg-sky-950/25 border-2 border-dashed border-sky-300 dark:border-sky-700'
                          : 'bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-600 dark:text-slate-300">{hourLabel(h.time, language)}</div>
                    <div className={`${big ? 'text-4xl' : 'text-3xl'} my-1`} aria-hidden>{visual.emoji}</div>
                    <div className={`${big ? 'text-xl' : 'text-lg'} font-black text-slate-900 dark:text-white`}>{h.temp}°</div>
                    <div className="h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mt-1">
                      <div className="h-full bg-blue-500" style={{ width: `${h.prob}%` }} />
                    </div>
                    <div className={`text-xs mt-1 font-bold ${rain ? 'text-blue-800 dark:text-blue-200' : 'text-slate-500'}`}>
                      💧 {h.prob}%
                    </div>
                    {h.mm > 0 && <div className="text-[11px] font-bold text-blue-800 dark:text-blue-200">{h.mm} mm</div>}
                    {level === 'heavy' && <div className="text-[10px] font-black text-blue-700 dark:text-blue-300">{t('rain_heavy', language)}</div>}
                    <div className="text-[10px] text-slate-500 mt-0.5">💨 {h.wind}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Next week: days 4 to 10 */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm">
            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-3">📅 {t('weather_next_week', language)}</h3>
            <ul className="divide-y divide-slate-200 dark:divide-slate-800">
              {days.slice(3).map((d) => {
                const level = dailyRainLevel(d.mm, d.prob);
                const visual = weatherVisual(d.code);
                return (
                  <li key={d.date} className={`py-3 ${level !== 'none' ? 'bg-sky-50/60 dark:bg-sky-950/20 -mx-2 px-2 rounded-xl' : ''}`}>
                    <div className="flex items-center gap-3">
                      <span className={`${big ? 'text-4xl' : 'text-3xl'}`} aria-hidden>{visual.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <div className={`${big ? 'text-lg' : 'text-base'} font-black text-slate-900 dark:text-white`}>
                          {fmt(toDate(d.date), language, { weekday: 'long' })}
                          <span className="ml-2 text-xs font-medium text-slate-500">
                            {fmt(toDate(d.date), language, { day: 'numeric', month: 'short' })}
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 truncate">{t(visual.key, language)}</div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className={`${big ? 'text-xl' : 'text-lg'} font-black text-slate-900 dark:text-white`}>{d.tMax}°</span>
                        <span className="text-sm text-slate-500"> / {d.tMin}°</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 mt-2 text-sm">
                      <div className="w-24 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500" style={{ width: `${d.prob}%` }} />
                      </div>
                      <span className="font-bold text-slate-700 dark:text-slate-200">💧 {d.prob}%</span>
                      {d.mm > 0 && <span className="text-slate-600 dark:text-slate-300">{d.mm} mm</span>}
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${LEVEL_BADGE[level]}`}>
                        {isThunder(d.code) ? '⚡ ' : ''}{t(`rain_${level}`, language)}
                      </span>
                      <span className="text-xs text-slate-500">💨 {d.wind} km/h</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Legend */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-4 text-sm text-slate-700 dark:text-slate-300 space-y-2">
            <h3 className="font-black text-slate-900 dark:text-white">{t('weather_legend', language)}</h3>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-sky-100 dark:bg-sky-950/60 border-2 border-blue-500 shrink-0" />
              {t('weather_legend_rain_hour', language)}
            </div>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-sky-50 dark:bg-sky-950/25 border-2 border-dashed border-sky-300 dark:border-sky-700 shrink-0" />
              {t('weather_legend_possible', language)}
            </div>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-sky-100 dark:bg-sky-950/60 border-2 border-red-500 shrink-0" />
              ⛈️ {t('w_thunder', language)} · ⚡ {t('weather_thunder_warn', language)}
            </div>
            <div>{t('weather_legend_chance', language)}</div>
            <div>{t('weather_legend_wind', language)} (km/h)</div>
            <div className="flex flex-wrap gap-2 pt-1">
              {(['none', 'light', 'moderate', 'heavy'] as RainLevel[]).map((l) => (
                <span key={l} className={`px-2 py-0.5 rounded-full text-xs font-bold ${LEVEL_BADGE[l]}`}>
                  {t(`rain_${l}`, language)}
                </span>
              ))}
            </div>
            <p className="text-xs text-slate-500 pt-1">
              <a href="https://open-meteo.com/" target="_blank" rel="noreferrer" className="underline">
                {t('weather_source', language)}
              </a>
            </p>
          </div>
        </>
      )}
    </section>
  );
};
