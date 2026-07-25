import React, { useState } from 'react';
import { Vegetable, Language } from '../types';
import { MARKETS } from '../data/mockData';
import { formatPrice, formatPercentChange, getPercentChangeColor } from '../utils/formatters';
import { TrendingUp, TrendingDown, ArrowRightLeft, LineChart, ShoppingBag, Bell, Share2, Info, Check, ShieldCheck, Calendar, Sparkles } from 'lucide-react';
import { t } from '../utils/translations';

interface PriceTableProps {
  vegetables: Vegetable[];
  selectedMarketId: string;
  language: Language;
  onAddToShoppingList: (veg: Vegetable) => void;
  onSetAlert: (veg: Vegetable) => void;
  onSelectTrend: (veg: Vegetable) => void;
  onSelectCompare: (veg: Vegetable) => void;
  shoppingListIds: string[];
  officialOnlyFilter?: boolean;
}

export const PriceTable: React.FC<PriceTableProps> = ({
  vegetables,
  selectedMarketId,
  language,
  onAddToShoppingList,
  onSetAlert,
  onSelectTrend,
  onSelectCompare,
  shoppingListIds,
  officialOnlyFilter = false
}) => {
  const [viewMode, setViewMode] = useState<'table' | 'card'>('card');
  const [copiedShareId, setCopiedShareId] = useState<string | null>(null);

  // Helper for current month (1-12)
  const currentMonth = new Date().getMonth() + 1;

  // Source tooltips dictionary
  const sourceTooltips: Record<string, string> = {
    'HARTI': 'හෙක්ටර් කොබ්බෑකඩුව කෘෂිකාර්මික පර්යේෂණ හා පුහුණු කිරීමේ ආයතනය (Official Wholesale Data)',
    'HARTI / DCS': 'HARTI සහ ජනලේඛන හා සංඛ්‍යාලේඛන දෙපාර්තමේන්තුවේ ඒකාබද්ධ දත්ත',
    'DCS': 'ජනලේඛන හා සංඛ්‍යාලේඛන දෙපාර්තමේන්තුව (Department of Census & Statistics)',
    'DOA SHEP': 'කෘෂිකර්ම දෙපාර්තමේන්තුවේ SHEP InfoHub දත්ත මූලාශ්‍රය',
    'CBSL': 'ශ්‍රී ලංකා මහ බැංකුවේ දෛනික මිල වාර්තාව (Central Bank Daily Report)'
  };

  const handleShareWhatsApp = (veg: Vegetable, priceAvg: number, priceMin: number, priceMax: number) => {
    const text = `🥗 *අද එළවළු මිල - ${veg.name_si} (${veg.name_en})*\n📍 වෙළඳපොල: ${selectedMarketId === 'all' ? 'සියලු වෙළඳපොලවල්' : selectedMarketId}\n💰 සාමාන්‍ය තොග මිල: රු. ${priceAvg} / kg (පරාසය: රු. ${priceMin} - ${priceMax})\n📅 දත්ත: අද සජීවීව\n👉 වැඩිදුර බලන්න: http://localhost:3000/`;
    
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedShareId(veg.id);
      setTimeout(() => setCopiedShareId(null), 2000);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-xl border border-slate-200 dark:border-slate-800 mb-8 font-sinhala">
      
      {/* Table Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-black text-slate-900 dark:text-white">
              {t('table_title', language)}
            </h3>
            {officialOnlyFilter && (
              <span className="bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-amber-300">
                නිල දත්ත පමණි
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t('table_subtitle', language)}
          </p>
        </div>

        {/* Desktop Table / Card View Toggle Switch */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setViewMode('card')}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              viewMode === 'card'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            📱 කාඩ්පත් (Cards)
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              viewMode === 'table'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            💻 වගුව (Table)
          </button>
        </div>
      </div>

      {/* Mode 1: Mobile / Responsive Stacked Card Grid View */}
      {viewMode === 'card' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {vegetables.map((veg) => {
            const priceRecord = selectedMarketId === 'all'
              ? veg.prices[0]
              : (veg.prices.find(p => p.market_id === selectedMarketId) || veg.prices[0]);

            if (!priceRecord) return null;

            const change = ((priceRecord.price_avg - priceRecord.prev_day_avg) / priceRecord.prev_day_avg) * 100;
            const isUp = change > 0;
            const isInCart = shoppingListIds.includes(veg.id);
            const isInSeason = veg.in_season_months ? veg.in_season_months.includes(currentMonth) : true;
            const confidenceCount = veg.prices.length;

            return (
              <div
                key={veg.id}
                className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-all relative overflow-hidden"
              >
                {/* Seasonal Badge */}
                {isInSeason && (
                  <div className="absolute top-3 right-3 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-700 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>සීසන් කාලය (In-Season)</span>
                  </div>
                )}

                <div>
                  {/* Top Produce Info */}
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={veg.image}
                      alt={veg.name_si}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-emerald-500/40 shadow-sm"
                    />
                    <div>
                      <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                        {veg.name_si}
                      </h4>
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-sans block">
                        {veg.name_en}
                      </span>
                      
                      {/* Confidence Indicator */}
                      <div className="mt-1 flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
                        <ShieldCheck className="w-3 h-3 text-emerald-600" />
                        <span>
                          {confidenceCount > 1 ? `${confidenceCount} වෙළඳපොලවල් තහවුරුයි` : '1 වෙළඳපොලක්'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Price Cards Banner */}
                  <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-700 mb-3 space-y-1.5">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs text-slate-500 font-sinhala">සාමාන්‍ය තොග මිල:</span>
                      <span className="text-xl font-black text-emerald-700 dark:text-emerald-400 font-sans">
                        {formatPrice(priceRecord.price_avg, language)}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-xs text-slate-500 border-t border-slate-100 dark:border-slate-800 pt-1.5">
                      <span>පරාසය (Min-Max):</span>
                      <span className="font-bold text-slate-700 dark:text-slate-300 font-sans">
                        රු. {priceRecord.price_min} - {priceRecord.price_max}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-xs text-slate-500">
                      <span>සපයා ඇති සල්ලර මිල:</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200 font-sans">
                        {formatPrice(priceRecord.price_retail_avg, language)}
                      </span>
                    </div>
                  </div>

                  {/* Inline Mini Sparkline & Change Row */}
                  <div className="flex items-center justify-between mb-4 px-1">
                    <div className="flex items-center gap-1.5">
                      <span className={`text-xs font-extrabold px-2 py-0.5 rounded-lg flex items-center gap-1 ${
                        isUp ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      }`}>
                        {isUp ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                        <span>{formatPercentChange(change)}</span>
                      </span>
                    </div>

                    {/* Source Tooltip */}
                    <div className="relative group cursor-help">
                      <span className="text-[11px] font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md flex items-center gap-1">
                        {priceRecord.source_name}
                        <Info className="w-3 h-3 text-slate-400" />
                      </span>
                      <div className="absolute right-0 bottom-full mb-1 hidden group-hover:block w-48 bg-slate-900 text-white text-[10px] p-2 rounded-xl shadow-xl z-30 font-sinhala">
                        {sourceTooltips[priceRecord.source_name] || priceRecord.source_name}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions Footer Bar */}
                <div className="pt-3 border-t border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {/* Add to shopping list */}
                    <button
                      onClick={() => onAddToShoppingList(veg)}
                      className={`p-2 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors ${
                        isInCart
                          ? 'bg-amber-500 text-emerald-950'
                          : 'bg-emerald-600 text-white hover:bg-emerald-700'
                      }`}
                      title={isInCart ? 'ලැයිස්තුවේ ඇත' : 'සාප්පු ලැයිස්තුවට එක් කරන්න'}
                    >
                      <ShoppingBag className="w-4 h-4" />
                      {isInCart && <Check className="w-3 h-3" />}
                    </button>

                    {/* Price trend modal button */}
                    <button
                      onClick={() => onSelectTrend(veg)}
                      className="p-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 rounded-xl text-xs font-bold"
                      title="ප්‍රස්ථාරය බලන්න"
                    >
                      <LineChart className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    </button>

                    {/* Compare modal button */}
                    <button
                      onClick={() => onSelectCompare(veg)}
                      className="p-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 rounded-xl text-xs font-bold"
                      title="වෙළඳපොල සංසන්දනය"
                    >
                      <ArrowRightLeft className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    </button>
                  </div>

                  {/* Share on WhatsApp */}
                  <button
                    onClick={() => handleShareWhatsApp(veg, priceRecord.price_avg, priceRecord.price_min, priceRecord.price_max)}
                    className="p-2 bg-emerald-100 dark:bg-slate-700 text-emerald-800 dark:text-emerald-300 rounded-xl text-xs font-bold flex items-center gap-1 hover:bg-emerald-200"
                    title="WhatsApp හරහා බෙදාගන්න"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{copiedShareId === veg.id ? 'පිටපත් විය!' : 'බෙදාගන්න'}</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        /* Mode 2: Traditional Desktop Widescreen Table View */
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase">
                <th className="py-3 px-3">එළවළු (Produce)</th>
                <th className="py-3 px-3">වෙළඳපොල</th>
                <th className="py-3 px-3">තොග පරාසය (Min-Max)</th>
                <th className="py-3 px-3">සාමාන්‍ය තොග මිල</th>
                <th className="py-3 px-3">සල්ලර මිල</th>
                <th className="py-3 px-3">24h වෙනස</th>
                <th className="py-3 px-3">මූලාශ්‍රය</th>
                <th className="py-3 px-3 text-right">ක්‍රියාකාරකම්</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {vegetables.map((veg) => {
                const priceRecord = selectedMarketId === 'all'
                  ? veg.prices[0]
                  : (veg.prices.find(p => p.market_id === selectedMarketId) || veg.prices[0]);

                if (!priceRecord) return null;

                const change = ((priceRecord.price_avg - priceRecord.prev_day_avg) / priceRecord.prev_day_avg) * 100;
                const isUp = change > 0;
                const isInCart = shoppingListIds.includes(veg.id);

                return (
                  <tr key={veg.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-3">
                        <img src={veg.image} alt={veg.name_si} className="w-10 h-10 rounded-xl object-cover border border-slate-200" />
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white text-sm">{veg.name_si}</div>
                          <div className="text-slate-400 font-sans text-[11px]">{veg.name_en}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 font-semibold text-slate-700 dark:text-slate-300">
                      {priceRecord.market_name_si}
                    </td>
                    <td className="py-3.5 px-3 font-sans text-slate-600 dark:text-slate-400">
                      රු. {priceRecord.price_min} - {priceRecord.price_max}
                    </td>
                    <td className="py-3.5 px-3 font-black text-sm text-emerald-700 dark:text-emerald-400 font-sans">
                      {formatPrice(priceRecord.price_avg, language)}
                    </td>
                    <td className="py-3.5 px-3 font-semibold text-slate-800 dark:text-slate-200 font-sans">
                      {formatPrice(priceRecord.price_retail_avg, language)}
                    </td>
                    <td className="py-3.5 px-3 font-bold font-sans">
                      <span className={`px-2 py-0.5 rounded-md ${isUp ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                        {formatPercentChange(change)}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-slate-500 font-sans">
                      {priceRecord.source_name}
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onAddToShoppingList(veg)}
                          className={`p-1.5 rounded-lg text-xs font-bold ${isInCart ? 'bg-amber-500 text-emerald-950' : 'bg-emerald-600 text-white'}`}
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => onSelectTrend(veg)} className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-700 dark:text-slate-300">
                          <LineChart className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => onSelectCompare(veg)} className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-700 dark:text-slate-300">
                          <ArrowRightLeft className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
};
