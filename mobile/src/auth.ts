import { createAuthClient } from 'better-auth/react';
import { expoClient } from '@better-auth/expo/client';
import * as SecureStore from 'expo-secure-store';

// Auth server (server/). On a phone, set EXPO_PUBLIC_API_URL in mobile/.env to http://<your-pc-ip>:4000
export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:4000';

// The session cookie is kept in SecureStore, so users stay signed in after the app restarts
export const authClient = createAuthClient({
  baseURL: API_URL,
  plugins: [expoClient({ scheme: 'slvegiprice', storagePrefix: 'slvegiprice', storage: SecureStore })]
});
