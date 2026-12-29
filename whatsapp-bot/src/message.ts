// Builds the Sinhala WhatsApp post: today's prices + a 3-day rain outlook. Pure: no network, no clock.
import type { PriceRecord, Vegetable } from '../../src/types';
import { formatDate, localized, unitLabel } from '../../src/utils/formatters';
import { t } from '../../src/utils/translations';
import { findRainWindows, weatherVisual, type DayForecast, type Forecast, type HourForecast } from '../../src/utils/weather';

export interface PriceMeta {
  report_date?: string;
  markets?: Record<string, string>;
}

const SITE = 'slvegitableprice.netlify.app';
const EMOJI: Record<string, string> = {
  carrot: '🥕', beans: '🫛', leeks: '🌿', cabbage: '🥬', brinjal: '🍆', ladies_finger: '🌱',
  tomato: '🍅', potato_local: '🥔', big_onion: '🧅', green_chilli: '🌶️', lime: '🍋', gotukola: '☘️'
};

// 14 -> "ප.ව. 2"; 0 and 24 -> "පෙ.ව. 12"
const period = (h: number) => (h % 24 < 12 ? 'පෙ.ව.' : 'ප.ව.');
const hour12 = (h: number) => (h % 12 === 0 ? 12 : h % 12);

// Hours [from, to): "පෙ.ව. 2–4", or "පෙ.ව. 11 – ප.ව. 1" when it crosses noon/midnight
export function hourRange(from: number, to: number): string {
  return period(from) === period(to)
    ? `${period(from)} ${hour12(from)}–${hour12(to)}`
    : `${period(from)} ${hour12(from)} – ${period(to)} ${hour12(to)}`;
}

const hourOf = (time: string) => Number(time.slice(11, 13));

// Dambulla is the newest same-day source; other vegetables fall back to their most recently updated market
function pickRecord(veg: Vegetable, meta: PriceMeta): { record: PriceRecord; fallback: boolean } | undefined {
  const dambulla = veg.prices.find(p => p.market_id === 'dambulla');
  if (dambulla) return { record: dambulla, fallback: false };
  const dateOf = (p: PriceRecord) => p.reported_date ?? meta.markets?.[p.market_id] ?? '';
  const newest = [...veg.prices].sort((a, b) => dateOf(b).localeCompare(dateOf(a)))[0];
  return newest && { record: newest, fallback: true };
}

function priceLine(veg: Vegetable, record: PriceRecord, fallback: boolean): string {
  const unit = unitLabel(veg.unit, 'si') === 'kg' ? '' : ` /${unitLabel(veg.unit, 'si')}`;
  let change = '';
  if (record.prev_day_avg) {
    const pct = Math.round(((record.price_avg - record.prev_day_avg) / record.prev_day_avg) * 100);
    change = pct > 0 ? `  🔺${pct}%` : pct < 0 ? `  🔻${-pct}%` : '  ➖';
  }
  return `${EMOJI[veg.id] ?? '🥗'} ${localized(veg, 'name', 'si')}${fallback ? '*' : ''}  *${Math.round(record.price_avg)}*${unit}${change}`;
}

// Rest of today in 3-hour blocks: "ප.ව. 3–6  🌧️ 28°  💧70%"
function todayBlocks(hours: HourForecast[], nowKey: string): string[] {
  const today = nowKey.slice(0, 10);
  const startBlock = Math.floor(hourOf(nowKey) / 3) * 3;
  const lines: string[] = [];
  for (let from = startBlock; from < 24; from += 3) {
    const block = hours.filter(h => h.time.startsWith(today) && hourOf(h.time) >= from && hourOf(h.time) < from + 3);
    if (!block.length) continue;
    const worst = block.reduce((a, b) => (b.code > a.code ? b : a));
    const night = from < 6 || from >= 18;
    const temp = Math.round(block.reduce((sum, h) => sum + h.temp, 0) / block.length);
    const prob = Math.max(...block.map(h => h.prob));
    lines.push(`${hourRange(from, from + 3)}  ${weatherVisual(worst.code, night).emoji} ${temp}°${prob >= 30 ? `  💧${prob}%` : ''}`);
  }
  return lines;
}

// One day's rain windows: "🌧️ පෙ.ව. 2–4 · සුළු වැසි (60%)", or "✅ වැසි නැත"
function dayRain(hours: HourForecast[], date: string, nowKey: string): string[] {
  const windows = findRainWindows(hours.filter(h => h.time.startsWith(date)))
    .filter(w => w.end.slice(0, 13) >= nowKey); // skip rain that is already over today
  if (!windows.length) return [`✅ ${t('rain_none', 'si')}`];
  return windows.map(w =>
    `${w.thunder ? '⛈️' : '🌧️'} ${hourRange(hourOf(w.start), hourOf(w.end) + 1)} · ${t(`rain_${w.level}`, 'si')} (${w.maxProb}%)`
  );
}

const dayTemps = (day: DayForecast | undefined) => (day ? ` · ${Math.round(day.tMin)}°–${Math.round(day.tMax)}°` : '');

/**
 * @param nowKey current Sri Lanka hour as 'YYYY-MM-DDTHH' (colomboHourKey())
 */
export function buildMessage(
  vegetables: Vegetable[],
  meta: PriceMeta,
  forecast: Forecast,
  placeName: string,
  nowKey: string
): string {
  const picked = vegetables.flatMap(veg => {
    const p = pickRecord(veg, meta);
    return p ? [{ veg, ...p }] : [];
  });
  const priceDate = meta.markets?.dambulla ?? meta.report_date;

  const lines = [
    `🥬 *${t('app_title', 'si')}*${priceDate ? `  ·  ${formatDate(priceDate, 'si')}` : ''}`,
    '_දඹුල්ල තොග මිල · රු. / kg_',
    '',
    ...picked.map(p => priceLine(p.veg, p.record, p.fallback)),
  ];
  if (picked.some(p => p.fallback)) lines.push('_* වෙනත් ආර්ථික මධ්‍යස්ථානයක මිල_');

  const dates = forecast.days.map(d => d.date).filter(d => d >= nowKey.slice(0, 10)).slice(0, 3);
  const dayNames = [t('weather_today', 'si'), t('weather_tomorrow', 'si'), t('weather_day_after', 'si')];
  lines.push('', '━━━━━━━━━━━━━━', `🌦️ *කාලගුණය${placeName ? ` · ${placeName}` : ''}*`, '');

  const blocks = todayBlocks(forecast.hours, nowKey);
  if (blocks.length) lines.push(`*${dayNames[0]} පැයෙන් පැය*`, ...blocks, '');

  dates.forEach((date, i) => {
    lines.push(`*${dayNames[i]}*${dayTemps(forecast.days.find(d => d.date === date))}`, ...dayRain(forecast.hours, date, nowKey));
  });

  lines.push('', `🔗 ${SITE}`);
  return lines.join('\n');
}
