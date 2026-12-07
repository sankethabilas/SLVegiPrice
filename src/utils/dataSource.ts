// Base URL of the published price JSON. The web build serves it from /data;
// the mobile build (see .env.mobile) reads it from GitHub so new scrapes show
// up without shipping a new app release.
export const DATA_BASE_URL = import.meta.env.VITE_DATA_BASE_URL ?? '/data';

// Public link appended to share texts. Inside the native app window.location
// points at the local WebView, so it only falls back to it on the web.
export const SITE_URL: string | null = import.meta.env.VITE_SITE_URL ?? null;
