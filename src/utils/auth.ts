import { createAuthClient } from 'better-auth/react';

// Auth server (server/). In dev, Vite proxies /api to it, so the page origin works.
export const authClient = createAuthClient({
  baseURL: import.meta.env.VITE_API_URL ?? window.location.origin
});

// Production builds offer sign-in only when they are pointed at a deployed auth server
export const AUTH_ENABLED = import.meta.env.DEV || !!import.meta.env.VITE_API_URL;
