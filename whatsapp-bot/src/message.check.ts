// Self-check for buildMessage. Run: npm test
import assert from 'node:assert/strict';
import type { Vegetable } from '../../src/types';
import type { Forecast, HourForecast } from '../../src/utils/weather';
import { buildMessage, hourRange } from './message';

assert.equal(hourRange(2, 4), 'පෙ.ව. 2–4');
assert.equal(hourRange(13, 15), 'ප.ව. 1–3');
assert.equal(hourRange(11, 13), 'පෙ.ව. 11 – ප.ව. 1');
assert.equal(hourRange(21, 24), 'ප.ව. 9 – පෙ.ව. 12');

const record = (market_id: string, price_avg: number, prev_day_avg: number) => ({
  market_id, market_name_si: '', market_name_en: '', price_min: price_avg - 50, price_max: price_avg + 50,
  price_avg, price_retail_avg: price_avg * 1.25, prev_day_avg, unit: 'kg', source: 'official' as const,
  source_name: '', reported_at: ''
});
const veg = (id: string, name_si: string, prices: ReturnType<typeof record>[], unit = 'kg'): Vegetable => ({
  id, name_si, name_en: id, name_ta: id, category: 'upcountry', unit, image: '', description_si: '', prices, history: []
});
const vegetables = [
  veg('carrot', 'කැරට්', [record('dambulla', 950, 850), record('kandy', 700, 700)]),
  veg('beans', 'බෝංචි', [record('dambulla', 400, 500)]),
  veg('lime', 'දෙහි', [record('dambulla', 300, 300)]),
  veg('potato_local', 'අර්තාපල්', [record('kandy', 260, 250)])
];

// Rain at 02:00 today and 13:00-14:00 tomorrow (thunder), dry the day after
const hours: HourForecast[] = [];
for (const date of ['2026-12-29', '2026-12-30', '2026-12-31']) {
  for (let h = 0; h < 24; h++) {
    const rain = (date === '2026-12-29' && h === 2) || (date === '2026-12-30' && (h === 13 || h === 14));
    hours.push({
      time: `${date}T${String(h).padStart(2, '0')}:00`, temp: 25, prob: rain ? 80 : 10,
      mm: rain ? 3 : 0, code: rain ? (date === '2026-12-30' ? 95 : 63) : 1, wind: 8
    });
  }
}
const forecast: Forecast = {
  hours,
  days: ['2026-12-29', '2026-12-30', '2026-12-31'].map(date => ({ date, code: 3, tMax: 31, tMin: 22, mm: 0, prob: 0, wind: 10 }))
};
const meta = { report_date: '2026-12-29', markets: { dambulla: '2026-12-29', kandy: '2026-12-28' } };

// Sent at 01:00, before the 2 AM rain
const msg = buildMessage(vegetables, meta, forecast, 'දඹුල්ල', '2026-12-29T01');
assert.match(msg, /දෙසැම්බර් 29/);
assert.match(msg, /කැරට්  \*950\*  🔺12%/);
assert.match(msg, /බෝංචි  \*400\*  🔻20%/);
assert.match(msg, /දෙහි  \*300\*  ➖/);
assert.match(msg, /අර්තාපල්\*  \*260\*/, 'vegetable without Dambulla price uses another market, marked *');
assert.match(msg, /වෙනත් ආර්ථික මධ්‍යස්ථානයක/);
assert.match(msg, /🌧️ පෙ\.ව\. 2–3 · මධ්‍යස්ථ වැසි \(80%\)/, 'today 2 AM rain');
assert.match(msg, /⛈️ ප\.ව\. 1–3 · මධ්‍යස්ථ වැසි \(80%\)/, 'tomorrow 1-3 PM thunderstorm');
assert.match(msg, /\*අනිද්දා\* · 22°–31°\n✅ වැසි නැත/, 'day after is dry');
assert.match(msg, /\*අද පැයෙන් පැය\*\nපෙ\.ව\. 12–3/, 'hourly blocks start at the current block');
assert.ok(msg.length < 2000, `message too long: ${msg.length}`);

// Sent at 10:00: the 2 AM rain is over, so today shows no rain
const later = buildMessage(vegetables, meta, forecast, '', '2026-12-29T10');
assert.match(later, /\*අද\* · 22°–31°\n✅ වැසි නැත/);
assert.ok(!later.includes('පෙ.ව. 12–3'), 'past hourly blocks are dropped');

console.log('message checks passed\n');
console.log(msg);
