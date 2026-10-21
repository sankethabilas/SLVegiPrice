import React, { useState } from 'react';
import { Vegetable, UserReport, Language } from '../types';
import { MARKETS } from '../data/mockData';
import { Sparkles, AlertTriangle, Check, X, Send, Store, User, Sprout } from 'lucide-react';
import { t } from '../utils/translations';

interface ReportPriceModalProps {
  isOpen: boolean;
  onClose: () => void;
  vegetables: Vegetable[];
  onSubmitReport: (report: UserReport) => void;
  language: Language;
}

export const ReportPriceModal: React.FC<ReportPriceModalProps> = ({
  isOpen,
  onClose,
  vegetables,
  onSubmitReport,
  language
}) => {
  if (!isOpen) return null;

  const [selectedVegId, setSelectedVegId] = useState<string>(vegetables[0]?.id || 'carrot');
  const [marketId, setMarketId] = useState<string>('dambulla');
  const [price, setPrice] = useState<number>(250);
  const [reporterType, setReporterType] = useState<'shopper' | 'vendor' | 'farmer'>('shopper');
  const [reporterName, setReporterName] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isOutlier, setIsOutlier] = useState<boolean>(false);

  const selectedVeg = vegetables.find(v => v.id === selectedVegId);
  const selectedMarketRecord = selectedVeg?.prices.find(p => p.market_id === marketId) || selectedVeg?.prices[0];

  const handlePriceChange = (val: number) => {
    setPrice(val);
    if (selectedMarketRecord) {
      const avg = selectedMarketRecord.price_avg;
      const deviation = Math.abs(val - avg) / avg;
      // Flag as outlier if >40% deviation from official median
      setIsOutlier(deviation > 0.4);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!price || !reporterName) return;

    const selectedMarket = MARKETS.find(m => m.id === marketId);

    const newReport: UserReport = {
      id: `rep-${Date.now()}`,
      vegetable_id: selectedVegId,
      vegetable_name_si: selectedVeg?.name_si || '',
      market_id: marketId,
      market_name_si: selectedMarket?.name_si || '',
      price: price,
      unit: '1 kg',
      reporter_type: reporterType,
      reporter_name: reporterName,
      timestamp: 'දැන් (සජීවී)',
      verified: !isOutlier, // If outlier, flag for review
      upvotes: 1,
      isOutlier: isOutlier
    };

    onSubmitReport(newReport);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 font-sinhala relative">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 dark:hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-amber-500/20 text-amber-500 rounded-2xl border border-amber-500/30">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {t('nav_report', language)} (Spot Price Report)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              වෙළඳපොලේ ඔබ දුටු සජීවී මිල අනෙකුත් පරිශීලකයින් සමග බෙදාගන්න
            </p>
          </div>
        </div>

        {isSubmitted ? (
          <div className="bg-emerald-100 text-emerald-900 p-6 rounded-2xl text-center space-y-2">
            <Check className="w-10 h-10 mx-auto text-emerald-600" />
            <h4 className="font-bold text-base">ඔබගේ මිල වාර්තාව සාර්ථකව යොමු කෙරිණි!</h4>
            <p className="text-xs">
              {isOutlier 
                ? '⚠️ මෙම මිල මධ්‍යන්‍යයට වඩා බෙහෙවින් වෙනස් බැවින් පරිපාලක සමාලෝචනය සඳහා යොමු කෙරිණි.'
                : 'පරිශීලක සජීවී ලැයිස්තුවේ සජීවීව ප්‍රකාශයට පත් කරන ලදී.'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Vegetable */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                එළවළු වර්ගය:
              </label>
              <select
                value={selectedVegId}
                onChange={(e) => setSelectedVegId(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-bold rounded-xl p-2.5"
              >
                {vegetables.map(v => (
                  <option key={v.id} value={v.id}>
                    {v.name_si} ({v.name_en})
                  </option>
                ))}
              </select>
            </div>

            {/* Market */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                වෙළඳපොල හෝ නගරය:
              </label>
              <select
                value={marketId}
                onChange={(e) => setMarketId(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-bold rounded-xl p-2.5"
              >
                {MARKETS.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.name_si}
                  </option>
                ))}
              </select>
            </div>

            {/* Spot Price */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                ඔබ දුටු සජීවී මිල (1 kg සදහා රු.):
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-emerald-600">රු.</span>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => handlePriceChange(Number(e.target.value))}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-bold rounded-xl pl-9 pr-4 py-2.5"
                  required
                />
              </div>

              {/* Automatic Outlier Warning (>40% deviation logic) */}
              {isOutlier && (
                <div className="mt-2 p-2.5 bg-amber-50 dark:bg-amber-950/60 border border-amber-300 text-amber-800 dark:text-amber-300 rounded-xl text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>
                    මෙම මිල රාජ්‍ය සාමාන්‍ය මිලට වඩා 40%කට වඩා වෙනස් වේ. ප්‍රකාශනයට පෙර තහවුරු කෙරේ.
                  </span>
                </div>
              )}
            </div>

            {/* Reporter Role */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                ඔබ කවුරුන්ද?:
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setReporterType('shopper')}
                  className={`py-2 px-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1 ${
                    reporterType === 'shopper' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  <span>පාරිභෝගික</span>
                </button>

                <button
                  type="button"
                  onClick={() => setReporterType('vendor')}
                  className={`py-2 px-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1 ${
                    reporterType === 'vendor' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Store className="w-3.5 h-3.5" />
                  <span>වෙළෙන්දා</span>
                </button>

                <button
                  type="button"
                  onClick={() => setReporterType('farmer')}
                  className={`py-2 px-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1 ${
                    reporterType === 'farmer' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Sprout className="w-3.5 h-3.5" />
                  <span>ගොවියා</span>
                </button>
              </div>
            </div>

            {/* Reporter Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                ඔබගේ නම / වෙළඳසැලේ නම:
              </label>
              <input
                type="text"
                value={reporterName}
                onChange={(e) => setReporterName(e.target.value)}
                placeholder="උදා: සුනිල් ප්‍රනාන්දු / පිටකොටුව වෙළඳසැල"
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-bold rounded-xl p-2.5"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-emerald-950 font-black text-xs rounded-xl shadow-lg hover:from-amber-600 hover:to-amber-700 transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>වාර්තාව යොමු කරන්න</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
