// Live price data: the same JSON files the website reads (refreshed by the hourly scraper)
import type { Vegetable } from '../../src/types';
import type { PriceMeta } from './message';

const DATA_URL = process.env.DATA_URL ?? 'https://slvegitableprice.netlify.app/data';

async function getJson<T>(file: string): Promise<T> {
  const res = await fetch(`${DATA_URL}/${file}?t=${Date.now()}`);
  if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`);
  return res.json() as Promise<T>;
}

export const fetchMeta = () => getJson<PriceMeta>('meta.json');
export const fetchVegetables = () => getJson<Vegetable[]>('prices.json');

// Changes whenever any market gets new prices; used to send once per update
export const priceKey = (meta: PriceMeta) => JSON.stringify([meta.report_date, meta.markets ?? {}]);
