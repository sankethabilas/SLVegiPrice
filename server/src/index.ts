import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { toNodeHandler } from 'better-auth/node';
import { auth, googleEnabled, WEB_ORIGIN } from './auth.js';

const app = express();
const PORT = Number(process.env.PORT ?? 4000);

app.use(cors({ origin: WEB_ORIGIN, credentials: true }));

// Better Auth reads the raw body itself, so it must be mounted before express.json()
app.all('/api/auth/*splat', toNodeHandler(auth));

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ ok: true, google: googleEnabled });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Auth server on http://localhost:${PORT} (Google sign-in ${googleEnabled ? 'on' : 'off'})`);
});
