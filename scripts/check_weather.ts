// Self-check for the rain logic in src/utils/weather.ts. Run: node scripts/check_weather.ts
import assert from 'node:assert/strict';
import {
  rainLevel, dailyRainLevel, findRainWindows, isRainHour, isPossibleRain, type HourForecast
} from '../src/utils/weather.ts';

const hour = (hh: number, mm: number, prob: number, code = 3): HourForecast => ({
  time: `2026-12-01T${String(hh).padStart(2, '0')}:00`, temp: 28, prob, mm, code, wind: 10
});

// Thresholds
assert.equal(rainLevel(0.4), 'none');
assert.equal(rainLevel(0.5), 'light');
assert.equal(rainLevel(2.5), 'moderate');
assert.equal(rainLevel(7.6), 'moderate');
assert.equal(rainLevel(7.7), 'heavy');
assert.equal(dailyRainLevel(0.5, 20), 'none');
assert.equal(dailyRainLevel(10, 80), 'moderate');
assert.equal(dailyRainLevel(50, 80), 'heavy');

// High chance with only drizzle is "possible", not a rain hour (monsoon case)
assert.equal(isRainHour(hour(9, 0.2, 100, 51)), false);
assert.equal(isPossibleRain(hour(9, 0.2, 100, 51)), true);
assert.equal(isRainHour(hour(9, 0, 30, 81)), true); // shower code
assert.equal(isRainHour(hour(9, 0, 30, 95)), true); // thunderstorm

// Rain hours merge; one dry hour is bridged, two dry hours split windows
const windows = findRainWindows([
  hour(13, 0, 10),
  hour(14, 1, 60),
  hour(15, 8, 90),
  hour(16, 0, 90, 51), // single dry hour inside the spell
  hour(17, 0.5, 70),
  hour(18, 0, 20),
  hour(19, 0, 20),
  hour(20, 0, 30, 95)
]);
assert.equal(windows.length, 2);
assert.deepEqual(windows[0], {
  start: '2026-12-01T14:00', end: '2026-12-01T17:00', totalMm: 9.5, maxProb: 90, level: 'heavy', thunder: false
});
assert.equal(windows[1].start, '2026-12-01T20:00');
assert.equal(windows[1].thunder, true);
assert.equal(windows[1].level, 'light');

assert.deepEqual(findRainWindows([hour(9, 0, 0), hour(10, 0.2, 95, 51)]), []);

console.log('weather checks passed');
