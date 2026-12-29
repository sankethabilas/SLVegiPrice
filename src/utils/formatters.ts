// Formatting utilities for Sri Lanka Vegetable Price Web App
import { ForecastBundle, ForecastItem, Language, PriceRecord, Vegetable } from '../types';
import { t } from './translations';
import { MARKETS } from '../data/mockData';

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  const value = sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  return Math.round(value * 100) / 100;
}

// Price shown for a vegetable: the chosen market's record, or for 'all' the median across markets.
// Returns undefined when the chosen market has no price for this vegetable.
export function getDisplayPrice(veg: Vegetable, marketId: string, language: string = 'si'): PriceRecord | undefined {
  if (marketId !== 'all') {
    return veg.prices.find(p => p.market_id === marketId);
  }
  if (veg.prices.length <= 1) return veg.prices[0];

  const label = t('median_of_markets', language as Language).replace('{n}', String(veg.prices.length));
  return {
    ...veg.prices[0],
    market_id: 'all',
    market_name_si: label,
    market_name_en: label,
    price_min: median(veg.prices.map(p => p.price_min)),
    price_max: median(veg.prices.map(p => p.price_max)),
    price_avg: median(veg.prices.map(p => p.price_avg)),
    price_retail_avg: median(veg.prices.map(p => p.price_retail_avg)),
    prev_day_avg: median(veg.prices.map(p => p.prev_day_avg)),
    source_name: [...new Set(veg.prices.map(p => p.source_name))].join(', ')
  };
}

// Whole days between an ISO date (YYYY-MM-DD) and today in Sri Lanka time
export function daysSince(isoDate: string): number {
  const todaySL = new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
  return Math.round((Date.parse(todaySL) - Date.parse(isoDate)) / 86400000);
}

const CURRENCY: Record<Language, string> = { si: 'රු.', en: 'Rs.', ta: 'ரூ.' };

export function currency(language: string = 'si'): string {
  return CURRENCY[language as Language] ?? CURRENCY.si;
}

export function formatPrice(amount: number, language: string = 'si'): string {
  return `${currency(language)} ${amount.toFixed(2)}`;
}

// Picks obj.<field>_<lang>, falling back to English, then Sinhala (e.g. name_ta -> name_en -> name_si)
export function localized(obj: object | undefined, field: string, language: Language): string {
  const o = (obj ?? {}) as Record<string, unknown>;
  return String(o[`${field}_${language}`] || o[`${field}_en`] || o[`${field}_si`] || '');
}

export function marketName(marketId: string, language: Language, record?: PriceRecord): string {
  const market = MARKETS.find(m => m.id === marketId);
  if (market) return localized(market, 'name', language);
  return record ? localized({ name_si: record.market_name_si, name_en: record.market_name_en }, 'name', language) : marketId;
}

// Same markup the scraper uses for the estimated retail price
const RETAIL_MARKUP = 1.25;

export interface DayPrice {
  avg: number;
  retail: number;
  min?: number;
  max?: number;
}

// A market's price on a given day: the full record on its own report date, else the daily average from its history
export function priceOnDate(record: PriceRecord, date: string): DayPrice | undefined {
  if (date === record.reported_date) {
    return { avg: record.price_avg, retail: record.price_retail_avg, min: record.price_min, max: record.price_max };
  }
  const point = record.history?.find(h => h.date === date);
  return point ? { avg: point.price, retail: Math.round(point.price * RETAIL_MARKUP * 100) / 100 } : undefined;
}

export function pricedMarketCount(veg: Vegetable, date: string): number {
  return veg.prices.filter(p => priceOnDate(p, date)).length;
}

// Up to 7 most recent days on which any market has a price for this vegetable, newest first
export function comparisonDates(veg: Vegetable): string[] {
  const dates = new Set<string>();
  for (const p of veg.prices) {
    if (p.reported_date) dates.add(p.reported_date);
    p.history?.forEach(h => dates.add(h.date));
  }
  return [...dates].sort().reverse().slice(0, 7);
}

// The newest day on which more than half of the markets have prices; else the day with the most markets
export function defaultComparisonDate(veg: Vegetable): string | undefined {
  const dates = comparisonDates(veg);
  const shared = dates.find(date => pricedMarketCount(veg, date) * 2 > veg.prices.length);
  if (shared) return shared;
  let best: string | undefined;
  for (const date of dates) {
    if (!best || pricedMarketCount(veg, date) > pricedMarketCount(veg, best)) best = date;
  }
  return best;
}

// Units come from the data as 'kg' / '1 kg', or Sinhala 'මිටිය' / '1 මිටිය (bundle)' for gotukola
export function unitLabel(unit: string, language: Language): string {
  return unit.includes('kg') ? 'kg' : t('unit_bunch', language);
}

// Fixed month names rather than Intl: Hermes (mobile) may ship without si/ta locale data
const MONTHS: Record<Language, string[]> = {
  si: ['ජනවාරි', 'පෙබරවාරි', 'මාර්තු', 'අප්‍රේල්', 'මැයි', 'ජූනි', 'ජූලි', 'අගෝස්තු', 'සැප්තැම්බර්', 'ඔක්තෝබර්', 'නොවැම්බර්', 'දෙසැම්බර්'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  ta: ['ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்']
};

// "2026-12-28" -> "දෙසැම්බර් 28" / "December 28" / "டிசம்பர் 28"
export function formatDate(isoDate: string, language: Language): string {
  const [, month, day] = isoDate.split('-').map(Number);
  if (!month || !day) return isoDate;
  return `${MONTHS[language][month - 1]} ${day}`;
}

// Header label for the price date: "අද (දෙසැම්බර් 28)" when it is today, else just the date
export function formatReportDate(isoDate: string, language: Language): string {
  const date = formatDate(isoDate, language);
  return daysSince(isoDate) === 0 ? t('today_label', language).replace('{date}', date) : date;
}

// A vegetable's forecast, only while it was made from the same market price date the app shows
export function forecastFor(bundle: ForecastBundle | null | undefined, veg: Vegetable): ForecastItem | undefined {
  const item = bundle?.items[veg.id];
  if (!bundle || !item?.forecasts.length) return undefined;
  const market = veg.prices.find(p => p.market_id === bundle.market_id);
  return market?.reported_date === bundle.base_date ? item : undefined;
}

// "Tomorrow", "+2 days", "Next week", "Next month"
export function forecastLabel(h: number, language: Language): string {
  if (h === 1) return t('forecast_tomorrow', language);
  if (h === 7) return t('forecast_next_week', language);
  if (h >= 28) return t('forecast_next_month', language);
  return t('forecast_in_days', language).replace('{n}', String(h));
}

export function formatPercentChange(change: number): string {
  const rounded = Math.round(change);
  return `${rounded > 0 ? '+' : ''}${rounded}%`;
}

export function getPercentChangeColor(change: number): string {
  if (change > 0) return 'text-amber-600 bg-amber-50';
  if (change < 0) return 'text-emerald-600 bg-emerald-50';
  return 'text-slate-600 bg-slate-50';
}

export function calculateChangePercentage(current: number, previous: number): {
  percent: number;
  formatted: string;
  isUp: boolean;
  isNeutral: boolean;
} {
  if (!previous || previous === 0) return { percent: 0, formatted: '0%', isUp: false, isNeutral: true };
  const diff = current - previous;
  const percent = Math.round((diff / previous) * 100);
  const isUp = percent > 0;
  const isNeutral = percent === 0;
  const formatted = `${isUp ? '+' : ''}${percent}%`;
  
  return { percent, formatted, isUp, isNeutral };
}
