import React, { useState } from 'react';
import { Vegetable, Language } from '../types';
import { currency, formatPrice, formatPercentChange, getDisplayPrice, localized, marketName } from '../utils/formatters';
import { TrendingUp, TrendingDown, ArrowRightLeft, LineChart, ShoppingBag, Share2, Info, Check, ShieldCheck, Sparkles } from 'lucide-react';
import { t } from '../utils/translations';
import { getShareLink, shareText } from '../utils/native';

interface PriceTableProps {
  vegetables: Vegetable[];
  selectedMarketId: string;
  language: Language;
  onAddToShoppingList: (veg: Vegetable) => void;
  onSelectTrend: (veg: Vegetable) => void;
  onSelectCompare: (veg: Vegetable) => void;
  shoppingListIds: string[];
}

export const PriceTable: React.FC<PriceTableProps> = ({
  vegetables,
  selectedMarketId,
  language,
  onAddToShoppingList,
  onSelectTrend,
  onSelectCompare,
  shoppingListIds
}) => {
  const [viewMode, setViewMode] = useState<'table' | 'card'>('card');
  const [copiedShareId, setCopiedShareId] = useState<string | null>(null);

  // Helper for current month (1-12)
  const currentMonth = new Date().getMonth() + 1;

  // Source tooltips dictionary
  const sourceTooltips: Record<string, string> = {
    'Dambulla DEC': t('source_tip_dambulla', language),
    'HARTI via GoviSaviya': t('source_tip_harti', language)
  };

  const handleShareWhatsApp = async (veg: Vegetable, priceAvg: number, priceMin: number, priceMax: number) => {
    const market = selectedMarketId === 'all' ? t('all_markets', language) : marketName(selectedMarketId, language);
    const rs = currency(language);
    const link = getShareLink();
    const text = `🥗 *${t('app_title', language)} - ${localized(veg, 'name', language)}*\n📍 ${t('share_market', language)}: ${market}\n💰 ${t('wholesale_avg', language)} ${rs} ${priceAvg} / kg (${rs} ${priceMin} - ${priceMax})${link ? `\n👉 ${t('share_see_more', language)}: ${link}` : ''}`;

    if (await shareText(text) === 'copied') {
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
            📱 {t('view_cards', language)}
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              viewMode === 'table'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            💻 {t('view_table', language)}
          </button>
        </div>
      </div>

      {/* Mode 1: Mobile / Responsive Stacked Card Grid View */}
      {viewMode === 'card' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {vegetables.map((veg) => {
            const priceRecord = getDisplayPrice(veg, selectedMarketId, language);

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
                    <span>{t('in_season', language)}</span>
                  </div>
                )}

                <div>
                  {/* Top Produce Info */}
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={veg.image}
                      alt={localized(veg, 'name', language)}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-emerald-500/40 shadow-sm"
                    />
                    <div>
                      <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                        {localized(veg, 'name', language)}
                      </h4>
                      {language !== 'en' && (
                        <span className="text-xs text-slate-500 dark:text-slate-400 font-sans block">
                          {veg.name_en}
                        </span>
                      )}
                      
                      {/* Confidence Indicator */}
                      <div className="mt-1 flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
                        <ShieldCheck className="w-3 h-3 text-emerald-600" />
                        <span>
                          {confidenceCount > 1 ? t('markets_confirmed', language).replace('{n}', String(confidenceCount)) : t('one_market', language)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Price Cards Banner */}
                  <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-700 mb-3 space-y-1.5">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs text-slate-500 font-sinhala">{t('wholesale_avg', language)}</span>
                      <span className="text-xl font-black text-emerald-700 dark:text-emerald-400 font-sans">
                        {formatPrice(priceRecord.price_avg, language)}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-xs text-slate-500 border-t border-slate-100 dark:border-slate-800 pt-1.5">
                      <span>{t('price_range', language)}</span>
                      <span className="font-bold text-slate-700 dark:text-slate-300 font-sans">
                        {currency(language)} {priceRecord.price_min} - {priceRecord.price_max}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-xs text-slate-500">
                      <span>{t('retail_est', language)}</span>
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
                      title={isInCart ? t('in_list', language) : t('add_to_list', language)}
                    >
                      <ShoppingBag className="w-4 h-4" />
                      {isInCart && <Check className="w-3 h-3" />}
                    </button>

                    {/* Price trend modal button */}
                    <button
                      onClick={() => onSelectTrend(veg)}
                      className="p-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 rounded-xl text-xs font-bold"
                      title={t('view_chart', language)}
                    >
                      <LineChart className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    </button>

                    {/* Compare modal button */}
                    <button
                      onClick={() => onSelectCompare(veg)}
                      className="p-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 rounded-xl text-xs font-bold"
                      title={t('compare_title', language)}
                    >
                      <ArrowRightLeft className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    </button>
                  </div>

                  {/* Share on WhatsApp */}
                  <button
                    onClick={() => handleShareWhatsApp(veg, priceRecord.price_avg, priceRecord.price_min, priceRecord.price_max)}
                    className="p-2 bg-emerald-100 dark:bg-slate-700 text-emerald-800 dark:text-emerald-300 rounded-xl text-xs font-bold flex items-center gap-1 hover:bg-emerald-200"
                    title={t('share_whatsapp', language)}
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{copiedShareId === veg.id ? t('copied', language) : t('share', language)}</span>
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
                <th className="py-3 px-3">{t('col_produce', language)}</th>
                <th className="py-3 px-3">{t('col_market', language)}</th>
                <th className="py-3 px-3">{t('col_wholesale_range', language)}</th>
                <th className="py-3 px-3">{t('col_wholesale_avg', language)}</th>
                <th className="py-3 px-3">{t('col_retail_est', language)}</th>
                <th className="py-3 px-3">{t('col_change_24h', language)}</th>
                <th className="py-3 px-3">{t('source_label', language)}</th>
                <th className="py-3 px-3 text-right">{t('col_actions', language)}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {vegetables.map((veg) => {
                const priceRecord = getDisplayPrice(veg, selectedMarketId, language);

                if (!priceRecord) return null;

                const change = ((priceRecord.price_avg - priceRecord.prev_day_avg) / priceRecord.prev_day_avg) * 100;
                const isUp = change > 0;
                const isInCart = shoppingListIds.includes(veg.id);

                return (
                  <tr key={veg.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-3">
                        <img src={veg.image} alt={localized(veg, 'name', language)} className="w-10 h-10 rounded-xl object-cover border border-slate-200" />
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white text-sm">{localized(veg, 'name', language)}</div>
                          {language !== 'en' && <div className="text-slate-400 font-sans text-[11px]">{veg.name_en}</div>}
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 font-semibold text-slate-700 dark:text-slate-300">
                      {marketName(priceRecord.market_id, language, priceRecord)}
                    </td>
                    <td className="py-3.5 px-3 font-sans text-slate-600 dark:text-slate-400">
                      {currency(language)} {priceRecord.price_min} - {priceRecord.price_max}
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
