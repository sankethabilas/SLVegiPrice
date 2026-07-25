import React from 'react';
import { Language } from '../types';
import { OFFICIAL_SOURCES } from '../data/mockData';
import { Info, ShieldCheck, Database, RefreshCw, X, ExternalLink } from 'lucide-react';
import { t } from '../utils/translations';

interface AboutDataModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const AboutDataModal: React.FC<AboutDataModalProps> = ({
  isOpen,
  onClose,
  language
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 font-sinhala relative">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 dark:hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-2xl border border-emerald-500/30">
            <Info className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              දත්ත මූලාශ්‍ර සහ ක්‍රමවේදය (Data Provenance & Methodology)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              "අද එළවළු මිල" යෙදුම මගින් පාරදෘශ්‍යභාවය සහ දත්ත නිරවද්‍යතාවය තහවුරු කරයි
            </p>
          </div>
        </div>

        <div className="space-y-4 text-xs text-slate-700 dark:text-slate-300">
          
          {/* Explanation of Hourly polling vs daily official update */}
          <div className="bg-emerald-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-emerald-200 dark:border-slate-700 space-y-2">
            <div className="flex items-center gap-2 font-bold text-sm text-emerald-800 dark:text-emerald-300">
              <RefreshCw className="w-4 h-4" />
              <span>පැයක් පාසා යාවත්කාලීන වන ආකාරය (Hourly Cadence):</span>
            </div>
            <p className="leading-relaxed">
              රාජ්‍ය ආයතනික දත්ත මූලාශ්‍ර (HARTI, කෘෂිකර්ම දෙපාර්තමේන්තුව ආදිය) සාමාන්‍යයෙන් දිනකට වරක් නව මිල වාර්තා නිකුත් කරයි. අපගේ සේවාදායකයන් පැයක් පාසා මෙම සියලු මූලාශ්‍ර පරික්ෂා කරමින් නව වාර්තා ප්‍රකාශයට පත් වූ සැනින් පද්ධතියට එක් කරයි. මීට අමතරව පරිශීලකයින්ගේ සජීවී වාර්තා (Spot Prices) මගින් සජීවී මිල නිරීක්ෂණය කෙරේ.
            </p>
          </div>

          {/* Official Sources List */}
          <h4 className="font-bold text-sm text-slate-900 dark:text-white pt-2">
            නිල රාජ්‍ය දත්ත මූලාශ්‍ර:
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {OFFICIAL_SOURCES.map((source, index) => (
              <div key={index} className="bg-slate-50 dark:bg-slate-800 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1">
                <div className="font-bold text-slate-900 dark:text-white flex items-center justify-between">
                  <span>{source.name_si}</span>
                  <a href={source.website} target="_blank" rel="noreferrer" className="text-emerald-600 hover:text-emerald-800">
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {source.description_si}
                </p>
                <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold pt-1">
                  සංඛ්‍යාතය: {source.update_frequency}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow"
            >
              තේරුණා, වසා දමන්න
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
