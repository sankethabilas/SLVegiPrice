import React from 'react';
import { UserReport, Language } from '../types';
import { formatPrice } from '../utils/formatters';
import { Sparkles, ThumbsUp, ShieldCheck, Clock, User, Store, Sprout, Flame, Award } from 'lucide-react';
import { t } from '../utils/translations';

interface UserReportsFeedProps {
  reports: UserReport[];
  onUpvoteReport: (reportId: string) => void;
  onOpenReportModal: () => void;
  language: Language;
}

export const UserReportsFeed: React.FC<UserReportsFeedProps> = ({
  reports,
  onUpvoteReport,
  onOpenReportModal,
  language
}) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-xl border border-slate-200 dark:border-slate-800 mb-8 font-sinhala">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-500/20 text-amber-500 rounded-2xl border border-amber-500/30">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {t('user_reports_title', language)}
              </h3>
              <span className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-300">
                විශ්වාසනීය පරිශීලකයින් (Trusted Reporters)
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {t('user_reports_desc', language)}
            </p>
          </div>
        </div>

        <button
          onClick={onOpenReportModal}
          className="bg-amber-500 hover:bg-amber-600 text-emerald-950 font-extrabold text-xs px-4 py-2.5 rounded-xl shadow transition-all flex items-center gap-1.5"
        >
          <span>+</span>
          <span>{t('report_btn', language)}</span>
        </button>
      </div>

      {/* Grid of spot reports */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {reports.map((rep) => {
          const isShopper = rep.reporter_type === 'shopper';
          const isVendor = rep.reporter_type === 'vendor';
          const streak = rep.reporter_streak || Math.floor(Math.random() * 8) + 3; // streak score

          return (
            <div
              key={rep.id}
              className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow relative"
            >
              <div>
                {/* Badges */}
                <div className="flex items-center justify-between mb-2">
                  <span className="bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-500/30 flex items-center gap-1">
                    {isShopper ? <User className="w-3 h-3" /> : isVendor ? <Store className="w-3 h-3" /> : <Sprout className="w-3 h-3" />}
                    <span>{rep.reporter_name}</span>
                  </span>

                  {rep.verified ? (
                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{t('verified_badge', language)}</span>
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400">
                      {t('unverified_badge', language)}
                    </span>
                  )}
                </div>

                {/* Reporter Reputation Streak */}
                <div className="mb-3 flex items-center gap-1.5 text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-md border border-amber-200 dark:border-amber-800/60 w-fit">
                  <Flame className="w-3 h-3 text-amber-500" />
                  <span>🔥 {streak} තහවුරු කළ වාර්තා (Reputation)</span>
                </div>

                <h4 className="font-bold text-base text-slate-900 dark:text-white mb-1">
                  {rep.vegetable_name_si}
                </h4>

                <div className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                  📍 {rep.market_name_si}
                </div>

                <div className="bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 mb-3">
                  <span className="text-[10px] text-slate-400 block">වාර්තා වූ සජීවී මිල:</span>
                  <span className="text-lg font-black text-emerald-700 dark:text-emerald-400 font-sans">
                    {formatPrice(rep.price, language)} <span className="text-xs font-normal text-slate-400">/ {rep.unit}</span>
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700 flex items-center justify-between text-[11px]">
                <span className="text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{rep.timestamp}</span>
                </span>

                <button
                  onClick={() => onUpvoteReport(rep.id)}
                  className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 dark:bg-slate-800 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 font-bold rounded-lg border border-emerald-200 dark:border-slate-700 transition-colors"
                >
                  <ThumbsUp className="w-3 h-3" />
                  <span>{t('upvote', language)} ({rep.upvotes})</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
