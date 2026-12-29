// Code shared with the web app (../src), so both apps use the same types, text, prices logic and seed data
export * from '../../src/types';
export { t, TRANSLATIONS } from '../../src/utils/translations';
export {
  getDisplayPrice,
  daysSince,
  formatPrice,
  currency,
  localized,
  marketName,
  formatDate,
  formatReportDate,
  unitLabel,
  priceOnDate,
  comparisonDates,
  defaultComparisonDate,
  pricedMarketCount,
  formatPercentChange,
  forecastFor,
  forecastLabel,
  calculateChangePercentage
} from '../../src/utils/formatters';
export type { DayPrice } from '../../src/utils/formatters';
export { MARKETS, CATEGORIES, OFFICIAL_SOURCES, MOCK_VEGETABLES } from '../../src/data/mockData';
export * from '../../src/utils/weather';
export * from '../../src/utils/legal';
