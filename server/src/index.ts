import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import express from 'express';
import cors from 'cors';
import { toNodeHandler } from 'better-auth/node';
import { auth, db, googleEnabled, WEB_ORIGIN } from './auth.js';

const app = express();
const PORT = Number(process.env.PORT ?? 4000);

app.use(cors({ origin: WEB_ORIGIN, credentials: true }));

// Better Auth reads the raw body itself, so it must be mounted before express.json()
app.all('/api/auth/*splat', toNodeHandler(auth));

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ ok: true, google: googleEnabled });
});

// Same paths and shapes as public/data/*.json, so clients only swap DATA_BASE_URL to <server>/api/data
const latestPublished = () =>
  db.collection<{ _id: string; vegetables: unknown[]; meta: object }>('published_prices').findOne({}, { sort: { updated_at: -1 } });

app.get('/api/data/prices.json', async (_req, res) => {
  const doc = await latestPublished();
  if (!doc) return void res.status(404).json({ error: 'No published prices yet' });
  res.json(doc.vegetables);
});

app.get('/api/data/meta.json', async (_req, res) => {
  const doc = await latestPublished();
  if (!doc) return void res.status(404).json({ error: 'No published prices yet' });
  res.json(doc.meta);
});

// Seeded from public/data/crop_guides.json by `npm run seed:guides`
app.get('/api/data/crop_guides.json', async (_req, res) => {
  res.json(await db.collection('crop_guides').find({}, { projection: { _id: 0 } }).toArray());
});

// Written by scripts/forecast/predict.py into the repo, not MongoDB; 404 lets the apps hide forecasts
const FORECASTS_FILE = new URL('../../public/data/forecasts.json', import.meta.url);
app.get('/api/data/forecasts.json', async (_req, res) => {
  try {
    res.type('json').send(await readFile(FORECASTS_FILE, 'utf8'));
  } catch {
    res.status(404).json({ error: 'No forecasts yet' });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Auth server on http://localhost:${PORT} (Google sign-in ${googleEnabled ? 'on' : 'off'})`);
});
