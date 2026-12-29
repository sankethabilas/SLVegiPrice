import type { ImageSourcePropType } from 'react-native';
import type { CropGuide, ForecastBundle, Vegetable } from './shared';
import bundledPrices from '../../public/data/prices.json';
import bundledMeta from '../../public/data/meta.json';
import bundledGuides from '../../public/data/crop_guides.json';

export interface PriceMeta {
  report_date?: string;
  label_si?: string;
  markets?: Record<string, string>;
}

// Where the scraper publishes prices.json / meta.json. Override with EXPO_PUBLIC_DATA_BASE_URL in mobile/.env,
// e.g. the Netlify site (https://<site>.netlify.app/data) or the Vite dev server (http://<your-pc-ip>:3000/data).
export const DATA_BASE_URL =
  process.env.EXPO_PUBLIC_DATA_BASE_URL ??
  'https://raw.githubusercontent.com/sankethabilas/SLVegiPrice/main/public/data';

// Public web link appended to share texts, if there is one
export const SITE_URL: string | null = process.env.EXPO_PUBLIC_SITE_URL ?? null;

// Copy of the published JSON at build time, shown until (or if) the live fetch succeeds
export const BUNDLED_VEGETABLES = bundledPrices as Vegetable[];
export const BUNDLED_META = bundledMeta as PriceMeta;
export const BUNDLED_GUIDES = bundledGuides as CropGuide[];

export async function fetchPublishedPrices(): Promise<{ vegetables: Vegetable[] | null; meta: PriceMeta | null }> {
  const [res, metaRes] = await Promise.all([
    fetch(`${DATA_BASE_URL}/prices.json?t=${Date.now()}`),
    fetch(`${DATA_BASE_URL}/meta.json?t=${Date.now()}`)
  ]);
  let vegetables: Vegetable[] | null = null;
  if (res.ok) {
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) vegetables = data;
  }
  const meta = metaRes.ok ? ((await metaRes.json()) as PriceMeta) : null;
  return { vegetables, meta };
}

// No bundled copy: an old forecast would be wrong, so without a live file the app shows none
export async function fetchForecasts(): Promise<ForecastBundle | null> {
  try {
    const res = await fetch(`${DATA_BASE_URL}/forecasts.json?t=${Date.now()}`);
    return res.ok ? ((await res.json()) as ForecastBundle) : null;
  } catch {
    return null;
  }
}

export async function fetchCropGuides(): Promise<CropGuide[] | null> {
  const res = await fetch(`${DATA_BASE_URL}/crop_guides.json?t=${Date.now()}`);
  if (!res.ok) return null;
  const data = await res.json();
  return Array.isArray(data) && data.length > 0 ? data : null;
}

// The web app serves /images/* from public/; the app bundles the same files
const LOCAL_IMAGES: Record<string, ImageSourcePropType> = {
  '/images/carrot.png': require('../../public/images/carrot.png'),
  '/images/gotukola.png': require('../../public/images/gotukola.png'),
};

export const imageSource = (uri: string): ImageSourcePropType =>
  LOCAL_IMAGES[uri] ?? { uri: uri.startsWith('/') && SITE_URL ? `${SITE_URL.replace(/\/$/, '')}${uri}` : uri };
