import { createAuthClient } from 'better-auth/react';

// Auth server (server/). In dev, Vite proxies /api to it, so the page origin works.
export const authClient = createAuthClient({
  baseURL: import.meta.env.VITE_API_URL ?? window.location.origin
});
