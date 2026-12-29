// Prints the message built from live data, without WhatsApp.
// Usage: npm run preview -- --lat 7.86 --lon 80.65 [--place දඹුල්ල]
import { parseArgs } from 'node:util';
import { colomboHourKey, fetchForecast } from '../../src/utils/weather';
import { buildMessage } from './message';
import { fetchMeta, fetchVegetables } from './site';

const { values } = parseArgs({ options: { lat: { type: 'string' }, lon: { type: 'string' }, place: { type: 'string' } } });
const lat = Number(values.lat ?? 7.86);
const lon = Number(values.lon ?? 80.65);

const [meta, vegetables, forecast] = await Promise.all([fetchMeta(), fetchVegetables(), fetchForecast(lat, lon)]);
console.log(buildMessage(vegetables, meta, forecast, values.place ?? '', colomboHourKey()));
