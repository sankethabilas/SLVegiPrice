import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { expo } from '@better-auth/expo';
import { MongoClient } from 'mongodb';

const required = (name: string) => {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name} in server/.env (see server/.env.example)`);
  return value;
};

export const WEB_ORIGIN = process.env.WEB_ORIGIN ?? 'http://localhost:3000';

const client = new MongoClient(required('MONGODB_URI'));
export const db = client.db(process.env.MONGODB_DB_NAME ?? 'sl_vegi_price');

const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL ?? 'http://localhost:4000',
  secret: required('BETTER_AUTH_SECRET'),
  database: mongodbAdapter(db, { client }),
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
  // Google sign-in stays off until both keys are in server/.env
  socialProviders:
    googleClientId && googleClientSecret
      ? { google: { clientId: googleClientId, clientSecret: googleClientSecret } }
      : {},
  // Farmers should not have to log in again every week
  session: { expiresIn: 60 * 60 * 24 * 30, updateAge: 60 * 60 * 24 },
  plugins: [expo()],
  // exp:// is Expo Go during development; slvegiprice:// is the built app
  trustedOrigins: [WEB_ORIGIN, 'slvegiprice://', 'exp://'],
});

export const googleEnabled = !!(googleClientId && googleClientSecret);
