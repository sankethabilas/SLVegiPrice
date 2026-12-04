import React from 'react';
import { Vegetable, Language } from '../types';
import { calculateChangePercentage, formatPrice, getDisplayPrice } from '../utils/formatters';
import { TrendingDown, TrendingUp, Sparkles, ArrowRightLeft } from 'lucide-react';
import { t } from '../utils/translations';

interface TopMoversProps {
  vegetables: Vegetable[];
  selectedMarketId: string;
  language: Language;
  onSelectVegetable: (veg: Vegetable) => void;
}

export const TopMoversTicker: React.FC<TopMoversProps> = ({
  vegetables,
  selectedMarketId,
  language,
  onSelectVegetable
}) => {
  // Extract movers (price changes compared to prev_day_avg)
  const itemsWithMovers = vegetables.map(veg => {
    const priceRecord = getDisplayPrice(veg, selectedMarketId, language);
    if (!priceRecord) return null;

    const change = calculateChangePercentage(priceRecord.price_avg, priceRecord.prev_day_avg);
    return {
      veg,
      priceRecord,
      change
    };
  }).filter((i): i is NonNullable<typeof i> => i !== null);

  // Sort top drops and top spikes
  const priceDrops = [...itemsWithMovers]
    .filter(i => i.change.percent < 0)
    .sort((a, b) => a.change.percent - b.change.percent)
    .slice(0, 4);

  const priceSpikes = [...itemsWithMovers]
    .filter(i => i.change.percent > 0)
    .sort((a, b) => b.change.percent - a.change.percent)
    .slice(0, 4);

  return (
    <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-900 text-white py-3 px-4 shadow-inner border-y border-emerald-700/60 my-4 rounded-2xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-3">
        
        {/* Title Tag */}
        <div className="flex items-center gap-2 shrink-0 bg-emerald-950/80 px-3 py-1.5 rounded-xl border border-emerald-600/50">
          <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-xs font-bold text-emerald-100 font-sinhala">
            {t('top_movers_title', language)}
          </span>
        </div>

        {/* Dynamic Movers Badge Strip */}
        <div className="w-full flex-1 overflow-x-auto no-scrollbar py-1">
          <div className="flex items-center gap-3 min-w-max">
            
            {/* PRICE DROPS (Green/Good) */}
            {priceDrops.map(({ veg, priceRecord, change }) => (
              <div
                key={`drop-${veg.id}`}
                onClick={() => onSelectVegetable(veg)}
                className="cursor-pointer bg-emerald-950/70 hover:bg-emerald-950 border border-emerald-500/50 hover:border-emerald-400 rounded-xl px-3 py-1.5 flex items-center gap-2.5 transition-all transform hover:-translate-y-0.5 shadow-sm group"
              >
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                  <TrendingDown className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-white font-sinhala">
                      {language === 'en' ? veg.name_en : veg.name_si}
                    </span>
                    <span className="bg-emerald-500/30 text-emerald-300 font-extrabold text-[10px] px-1.5 py-0.2 rounded">
                      {change.formatted}
                    </span>
                  </div>
                  <div className="text-[11px] text-emerald-200/90 font-medium">
                    {formatPrice(priceRecord.price_avg, language)} / kg
                  </div>
                </div>
              </div>
            ))}

            <div className="w-px h-6 bg-emerald-700/60 my-auto"></div>

            {/* PRICE SPIKES (Amber/Alert) */}
            {priceSpikes.map(({ veg, priceRecord, change }) => (
              <div
                key={`spike-${veg.id}`}
                onClick={() => onSelectVegetable(veg)}
                className="cursor-pointer bg-emerald-950/70 hover:bg-emerald-950 border border-amber-500/50 hover:border-amber-400 rounded-xl px-3 py-1.5 flex items-center gap-2.5 transition-all transform hover:-translate-y-0.5 shadow-sm group"
              >
                <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-white font-sinhala">
                      {language === 'en' ? veg.name_en : veg.name_si}
                    </span>
                    <span className="bg-amber-500/30 text-amber-300 font-extrabold text-[10px] px-1.5 py-0.2 rounded">
                      {change.formatted}
                    </span>
                  </div>
                  <div className="text-[11px] text-emerald-200/90 font-medium">
                    {formatPrice(priceRecord.price_avg, language)} / kg
                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    </div>
  );
};
