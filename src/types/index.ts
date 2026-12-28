export type Category = 
  | 'all' 
  | 'upcountry' 
  | 'lowcountry' 
  | 'roots_onions' 
  | 'chillies_spices' 
  | 'leafy_greens';

export type Language = 'si' | 'en' | 'ta';

export interface Market {
  id: string;
  name_si: string;
  name_en: string;
  name_ta: string;
  region: string;
  region_si: string;
  isMajorHub: boolean;
  latitude: number;
  longitude: number;
}

export interface PriceRecord {
  market_id: string;
  market_name_si: string;
  market_name_en: string;
  price_min: number;
  price_max: number;
  price_avg: number;
  price_retail_avg: number;
  prev_day_avg: number;
  unit: string;
  source: 'official' | 'crowdsourced';
  source_name: string;
  reported_at: string;
  // ISO date of this market's prices; reported_at is the same date as a Sinhala label
  reported_date?: string;
  // Recent daily average prices at this market, used to compare markets on the same day
  history?: { date: string; price: number }[];
}

export interface Vegetable {
  id: string;
  name_si: string;
  name_en: string;
  name_ta: string;
  category: Category;
  unit: string;
  image: string;
  description_si: string;
  description_en?: string;
  description_ta?: string;
  in_season_months?: number[];
  prices: PriceRecord[];
  history: {
    date: string;
    date_si: string;
    price: number;
  }[];
}

export interface UserReport {
  id: string;
  vegetable_id: string;
  vegetable_name_si: string;
  market_id: string;
  market_name_si: string;
  price: number;
  unit: string;
  reporter_type: 'shopper' | 'vendor' | 'farmer';
  reporter_name: string;
  reporter_streak?: number;
  timestamp: string;
  verified: boolean;
  upvotes: number;
  isOutlier?: boolean;
}

export interface PriceAlert {
  id: string;
  vegetable_id: string;
  vegetable_name_si: string;
  target_price: number;
  market_id: string;
  market_name_si: string;
  condition: 'below' | 'above';
  notify_channel: 'whatsapp' | 'sms' | 'email';
  contact: string;
  active: boolean;
  created_at: string;
}

export interface ShoppingItem {
  vegetable_id: string;
  name_si: string;
  name_en: string;
  name_ta: string;
  unit: string;
  quantity: number;
  pricePerUnit: number;
}

// Crop guide sections, in display order. Text is written from Dept. of Agriculture recommendations
export const GUIDE_SECTION_KEYS = [
  'area_season', 'soil', 'water', 'nursery_planting', 'fertilizer', 'protection_seed_health',
  'pests', 'diseases', 'harvest_postharvest', 'soil_testing', 'seed_production', 'organic', 'other'
] as const;
export type GuideSectionKey = typeof GUIDE_SECTION_KEYS[number];

export interface GuideSection {
  key: GuideSectionKey;
  en: string;
  si: string;
}

export interface CropGuide {
  id: string; // = Vegetable.id
  source_url: string;
  source_url_si?: string;
  source_url_ta?: string;
  sections: GuideSection[];
}
