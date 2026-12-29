import React, { useState } from 'react';
import { Vegetable, Language, PriceRecord } from '../types';
import { MARKETS } from '../data/mockData';
import {
  comparisonDates, currency, DayPrice, daysSince, defaultComparisonDate, formatDate, formatPrice, localized,
  marketName, priceOnDate, pricedMarketCount
} from '../utils/formatters';
import { ArrowRightLeft, Sparkles, MapPin, CheckCircle2, TrendingUp, TrendingDown, Building2 } from 'lucide-react';
import { t } from '../utils/translations';

interface MarketComparisonProps {
  vegetables: Vegetable[];
  initialVegetable?: Vegetable;
  language: Language;
  onClose?: () => void;
}

export const MarketComparison: React.FC<MarketComparisonProps> = ({
  vegetables,
  initialVegetable,
  language,
  onClose
}) => {
  const [selectedVegId, setSelectedVegId] = useState<string>(
    initialVegetable ? initialVegetable.id : vegetables[0]?.id || 'carrot'
  );

  // Day the user picked; null means the default (the day most markets have prices for)
  const [pickedDate, setPickedDate] = useState<string | null>(null);

  const selectedVeg = vegetables.find(v => v.id === selectedVegId) || vegetables[0];

  if (!selectedVeg) return null;

  // Markets publish on different days, so every market is compared on the same day
  const dates = comparisonDates(selectedVeg);
  const selectedDate = pickedDate && dates.includes(pickedDate) ? pickedDate : defaultComparisonDate(selectedVeg);
  // Data from before per-day history existed: fall back to each market's latest price
  const dayPrice = (record: PriceRecord): DayPrice | undefined => selectedDate
    ? priceOnDate(record, selectedDate)
    : { avg: record.price_avg, retail: record.price_retail_avg, min: record.price_min, max: record.price_max };
  const dayLabel = (date: string) =>
    daysSince(date) === 0 ? t('today', language) : daysSince(date) === 1 ? t('yesterday', language) : formatDate(date, language);

  const sortedPrices = selectedVeg.prices
    .flatMap(record => {
      const day = dayPrice(record);
      return day ? [{ record, day }] : [];
    })
    .sort((a, b) => a.day.avg - b.day.avg);
  const cheapest = sortedPrices[0];
  const expensive = sortedPrices[sortedPrices.length - 1];
  const priceDifference = cheapest && expensive ? Math.round(expensive.day.avg - cheapest.day.avg) : 0;

  return (
    <div className="bg-gradient-to-br from-slate-900 to-emerald-950 text-white rounded-3xl p-6 shadow-2xl border border-emerald-700/60 mb-8 relative overflow-hidden">
      
      {/* Glow background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-emerald-800/80 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-800/80 rounded-2xl border border-emerald-600 shadow-inner text-amber-400">
            <ArrowRightLeft className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-extrabold text-white font-sinhala">
                {t('compare_title', language)}
              </h2>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/40">
                {t('live_data', language)}
              </span>
            </div>
            <p className="text-xs text-emerald-200/80 font-sinhala">
              {t('compare_subtitle', language)}
            </p>
          </div>
        </div>

        {/* Vegetable Switcher Dropdown */}
        <div className="flex items-center gap-2 bg-emerald-900/90 p-2 rounded-2xl border border-emerald-700 w-full md:w-auto">
          <span className="text-xs font-bold text-emerald-300 ml-1 font-sinhala">{t('select_vegetable', language)}</span>
          <select
            value={selectedVegId}
            onChange={(e) => { setSelectedVegId(e.target.value); setPickedDate(null); }}
            className="bg-emerald-950 text-white font-bold text-xs rounded-xl px-3 py-2 border border-emerald-600 focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer flex-1"
          >
            {vegetables.map(v => (
              <option key={v.id} value={v.id}>
                {language === 'en' ? v.name_en : `${localized(v, 'name', language)} (${v.name_en})`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Day picker: every market below is shown for this one day */}
      {dates.length > 0 && (
        <div className="mb-6">
          <span className="text-xs font-bold text-emerald-300 font-sinhala block mb-2">{t('compare_day', language)}</span>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {dates.map(date => (
              <button
                key={date}
                onClick={() => setPickedDate(date)}
                className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                  date === selectedDate
                    ? 'bg-amber-400 text-emerald-950 border-amber-300'
                    : 'bg-emerald-900/70 text-emerald-200 border-emerald-700 hover:bg-emerald-800'
                }`}
              >
                <span className="block font-sinhala">{dayLabel(date)}</span>
                <span className="block text-[10px] font-normal opacity-80">
                  {pricedMarketCount(selectedVeg, date) === 1 ? t('one_market', language) : t('markets_count', language).replace('{n}', String(pricedMarketCount(selectedVeg, date)))}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Selected Vegetable Overview Banner */}
      <div className="bg-emerald-900/60 rounded-2xl p-4 border border-emerald-700/60 mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src={selectedVeg.image}
            alt={localized(selectedVeg, 'name', language)}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-500 shadow-md"
          />
          <div>
            <h3 className="text-lg font-bold text-white font-sinhala flex items-center gap-2">
              <span>{localized(selectedVeg, 'name', language)}</span>
              {language !== 'en' && <span className="text-xs font-normal text-emerald-300">({selectedVeg.name_en})</span>}
            </h3>
            <p className="text-xs text-emerald-200/90 font-sinhala mt-1">
              {localized(selectedVeg, 'description', language)}
            </p>
          </div>
        </div>

        {/* Highlight Insights */}
        {cheapest && sortedPrices.length > 1 && (
          <div className="flex items-center gap-3 bg-emerald-950/90 px-4 py-2.5 rounded-xl border border-amber-500/40">
            <div className="text-right">
              <span className="text-[10px] text-amber-300 uppercase tracking-wide block font-sinhala">{t('cheapest_market', language)}</span>
              <span className="font-extrabold text-sm text-white font-sinhala">
                {marketName(cheapest.record.market_id, language, cheapest.record)} ({formatPrice(cheapest.day.avg, language)})
              </span>
            </div>
            <div className="bg-amber-500 text-emerald-950 font-bold text-xs px-2 py-1 rounded-lg">
              {t('saving_amount', language).replace('{amount}', `${currency(language)} ${priceDifference}`)}
            </div>
          </div>
        )}
      </div>

      {/* Markets Side-by-Side Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {selectedVeg.prices.map((record) => {
          const day = dayPrice(record);
          const isCheapest = sortedPrices.length > 1 && record.market_id === cheapest?.record.market_id;
          const isExpensive = sortedPrices.length > 1 && record.market_id === expensive?.record.market_id;

          if (!day) {
            return (
              <div key={record.market_id} className="rounded-2xl p-4 bg-slate-900/50 border border-dashed border-slate-700 opacity-60 flex flex-col justify-between">
                <div className="flex items-center gap-2 mb-3 mt-1">
                  <Building2 className="w-4 h-4 text-slate-500" />
                  <h4 className="font-bold text-sm text-slate-300 font-sinhala">{marketName(record.market_id, language, record)}</h4>
                </div>
                <p className="text-xs text-slate-500 font-sinhala">{t('no_price_this_day', language)}</p>
              </div>
            );
          }

          return (
            <div
              key={record.market_id}
              className={`rounded-2xl p-4 transition-all relative flex flex-col justify-between ${
                isCheapest
                  ? 'bg-gradient-to-b from-emerald-900 to-emerald-950 border-2 border-amber-400 shadow-lg shadow-amber-500/10'
                  : isExpensive
                  ? 'bg-slate-900/90 border border-slate-700'
                  : 'bg-emerald-950/70 border border-emerald-800/80'
              }`}
            >
              {/* Badge Header */}
              {isCheapest && (
                <div className="absolute -top-3 left-4 bg-amber-400 text-emerald-950 font-extrabold text-[10px] px-2.5 py-0.5 rounded-full uppercase shadow-md flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> {t('best_price', language)}
                </div>
              )}

              <div>
                <div className="flex items-center gap-2 mb-3 mt-1">
                  <Building2 className={`w-4 h-4 ${isCheapest ? 'text-amber-400' : 'text-emerald-400'}`} />
                  <h4 className="font-bold text-sm text-white font-sinhala">
                    {marketName(record.market_id, language, record)}
                  </h4>
                </div>

                <div className="space-y-2 text-xs mb-4">
                  <div className="bg-emerald-900/60 p-2.5 rounded-xl flex justify-between items-center border border-emerald-800">
                    <span className="text-emerald-200 font-sinhala">{t('wholesale_avg', language)}</span>
                    <span className="font-extrabold text-sm text-white font-sans">
                      {formatPrice(day.avg, language)}
                    </span>
                  </div>

                  {day.min !== undefined && day.max !== undefined && (
                    <div className="flex justify-between items-center text-emerald-200/90 px-1">
                      <span className="font-sinhala">{t('wholesale_range', language)}</span>
                      <span className="font-medium font-sans">{currency(language)} {day.min} - {day.max}</span>
                    </div>
                  )}

                  <div className="flex justify-between items-center text-emerald-200/90 px-1">
                    <span className="font-sinhala">{t('retail_est', language)}</span>
                    <span className="font-semibold text-white font-sans">{formatPrice(day.retail, language)}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-emerald-800/60 flex items-center justify-between text-[10px] text-emerald-400">
                <span>{t('source_label', language)}: {record.source_name}</span>
                <span>{selectedDate ? formatDate(selectedDate, language) : record.reported_at}</span>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
