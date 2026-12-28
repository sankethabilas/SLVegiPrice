import React, { useState } from 'react';
import { Vegetable, Language, Market } from '../types';
import { MARKETS } from '../data/mockData';
import { currency, formatDate, formatPrice, localized, marketName } from '../utils/formatters';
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

  const selectedVeg = vegetables.find(v => v.id === selectedVegId) || vegetables[0];

  if (!selectedVeg) return null;

  // Find min price market and max price market
  const sortedPrices = [...selectedVeg.prices].sort((a, b) => a.price_avg - b.price_avg);
  const cheapestMarket = sortedPrices[0];
  const expensiveMarket = sortedPrices[sortedPrices.length - 1];
  const priceDifference = expensiveMarket && cheapestMarket ? expensiveMarket.price_avg - cheapestMarket.price_avg : 0;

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
            onChange={(e) => setSelectedVegId(e.target.value)}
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
        {cheapestMarket && (
          <div className="flex items-center gap-3 bg-emerald-950/90 px-4 py-2.5 rounded-xl border border-amber-500/40">
            <div className="text-right">
              <span className="text-[10px] text-amber-300 uppercase tracking-wide block font-sinhala">{t('cheapest_market', language)}</span>
              <span className="font-extrabold text-sm text-white font-sinhala">
                {marketName(cheapestMarket.market_id, language, cheapestMarket)} ({formatPrice(cheapestMarket.price_avg, language)})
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
          const isCheapest = record.market_id === cheapestMarket?.market_id;
          const isExpensive = record.market_id === expensiveMarket?.market_id;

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
                      {formatPrice(record.price_avg, language)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-emerald-200/90 px-1">
                    <span className="font-sinhala">{t('wholesale_range', language)}</span>
                    <span className="font-medium font-sans">{currency(language)} {record.price_min} - {record.price_max}</span>
                  </div>

                  <div className="flex justify-between items-center text-emerald-200/90 px-1">
                    <span className="font-sinhala">{t('retail_est', language)}</span>
                    <span className="font-semibold text-white font-sans">{formatPrice(record.price_retail_avg, language)}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-emerald-800/60 flex items-center justify-between text-[10px] text-emerald-400">
                <span>{t('source_label', language)}: {record.source_name}</span>
                <span>{record.reported_date ? formatDate(record.reported_date, language) : record.reported_at}</span>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
