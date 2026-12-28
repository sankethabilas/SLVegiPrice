// Formatting utilities for Sri Lanka Vegetable Price Web App
import { Language, PriceRecord, Vegetable } from '../types';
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

// Units come from the data as 'kg' or Sinhala 'මිටිය' (bunch, for gotukola)
export function unitLabel(unit: string, language: Language): string {
  return unit === 'kg' ? 'kg' : t('unit_bunch', language);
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
