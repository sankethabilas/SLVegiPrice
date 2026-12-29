import React from 'react';
import { Language } from '../types';
import { OFFICIAL_SOURCES } from '../data/mockData';
import { Info, ShieldCheck, Database, RefreshCw, X, ExternalLink } from 'lucide-react';
import { t } from '../utils/translations';
import { localized } from '../utils/formatters';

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
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 font-sinhala relative"
      >

        <button
          autoFocus
          onClick={onClose}
          aria-label={t('close', language)}
          className="absolute top-5 right-5 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-2xl border border-emerald-500/30">
            <Info className="w-6 h-6" />
          </div>
          <div>
            <h2 id="about-title" className="text-lg font-extrabold text-slate-900 dark:text-white">
              {t('about_title', language)}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('about_subtitle', language)}
            </p>
          </div>
        </div>

        <div className="space-y-4 text-xs text-slate-700 dark:text-slate-300">
          
          {/* Explanation of Hourly polling vs daily official update */}
          <div className="bg-emerald-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-emerald-200 dark:border-slate-700 space-y-2">
            <div className="flex items-center gap-2 font-bold text-sm text-emerald-800 dark:text-emerald-300">
              <RefreshCw className="w-4 h-4" />
              <span>{t('about_schedule_title', language)}</span>
            </div>
            <p className="leading-relaxed">
              {t('about_schedule_body', language)}
            </p>
          </div>

          {/* How the price forecast works and how far to trust it */}
          <div className="bg-sky-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-sky-200 dark:border-slate-700 space-y-2">
            <h3 className="font-bold text-sm text-sky-900 dark:text-sky-200">{t('about_forecast_title', language)}</h3>
            <p className="leading-relaxed">{t('about_forecast_body', language)}</p>
          </div>

          {/* Official Sources List */}
          <h3 className="font-bold text-sm text-slate-900 dark:text-white pt-2">
            {t('about_sources_title', language)}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {OFFICIAL_SOURCES.map((source, index) => (
              <div key={index} className="bg-slate-50 dark:bg-slate-800 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1">
                <div className="font-bold text-slate-900 dark:text-white flex items-center justify-between">
                  <span>{localized(source, 'name', language)}</span>
                  <a href={source.website} target="_blank" rel="noreferrer" aria-label={localized(source, 'name', language)} className="text-emerald-700 hover:text-emerald-900 dark:text-emerald-400">
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {localized(source, 'description', language)}
                </p>
                <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold pt-1">
                  {t('source_frequency', language)}: {t('freq_daily', language)}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow"
            >
              {t('about_ok_close', language)}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
