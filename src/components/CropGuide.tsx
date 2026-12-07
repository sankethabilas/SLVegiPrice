import React, { useEffect, useState } from 'react';
import { CropGuide as CropGuideData, GUIDE_SECTION_KEYS, Language, Vegetable } from '../types';
import { t } from '../utils/translations';
import { DATA_BASE_URL } from '../utils/dataSource';
import { AlertTriangle, ChevronDown, ExternalLink } from 'lucide-react';

interface CropGuideProps {
  vegetables: Vegetable[];
  language: Language;
  isAccessibilityMode: boolean;
}

// "- " lines render as bullets, other lines as paragraphs
const GuideText: React.FC<{ text: string }> = ({ text }) => {
  const lines = text.split('\n').filter((l) => l.trim());
  return (
    <div className="space-y-1.5">
      {lines.map((line, i) =>
        line.startsWith('- ') ? (
          <p key={i} className="flex gap-2 pl-1">
            <span className="text-emerald-600 dark:text-emerald-400 font-black">•</span>
            <span>{line.slice(2)}</span>
          </p>
        ) : (
          <p key={i}>{line}</p>
        )
      )}
    </div>
  );
};

export const CropGuide: React.FC<CropGuideProps> = ({ vegetables, language, isAccessibilityMode }) => {
  const [guides, setGuides] = useState<CropGuideData[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [selectedId, setSelectedId] = useState<string>(vegetables[0]?.id ?? '');
  const big = isAccessibilityMode;

  useEffect(() => {
    fetch(`${DATA_BASE_URL}/crop_guides.json`)
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: CropGuideData[]) => setGuides(data))
      .catch(() => setFailed(true));
  }, []);

  const veg = vegetables.find((v) => v.id === selectedId) ?? vegetables[0];
  const guide = guides?.find((g) => g.id === veg?.id);
  const sections = guide
    ? GUIDE_SECTION_KEYS.flatMap((key) => guide.sections.filter((s) => s.key === key))
    : [];
  const sourceUrl = guide && ((language === 'si' && guide.source_url_si) || (language === 'ta' && guide.source_url_ta) || guide.source_url);
  const vegName = (v: Vegetable) => (language === 'si' ? v.name_si : language === 'ta' ? v.name_ta : v.name_en);

  return (
    <section className="space-y-5 font-sinhala">
      {/* Title + crop picker */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-3">
        <h2 className={`${big ? 'text-2xl' : 'text-xl'} font-black text-slate-900 dark:text-white`}>
          🌱 {t('guide_title', language)}
        </h2>
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400">{t('guide_pick_crop', language)}</p>
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          {vegetables.map((v) => (
            <button
              key={v.id}
              onClick={() => setSelectedId(v.id)}
              aria-pressed={v.id === veg?.id}
              className={`shrink-0 flex items-center gap-2 pl-1 pr-3 py-1 rounded-2xl border text-sm font-bold transition-all ${
                v.id === veg?.id
                  ? 'bg-emerald-600 border-emerald-600 text-white shadow'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-400'
              }`}
            >
              <img src={v.image} alt="" className="w-8 h-8 rounded-xl object-cover bg-white" />
              {vegName(v)}
            </button>
          ))}
        </div>
      </div>

      {failed && !guides && (
        <div className="flex items-start gap-2 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-800 rounded-2xl px-4 py-3 text-sm">
          <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{t('guide_empty', language)}</span>
        </div>
      )}

      {guides && veg && (
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <img src={veg.image} alt="" className="w-14 h-14 rounded-2xl object-cover bg-white border border-slate-200 dark:border-slate-700" />
            <div>
              <h3 className={`${big ? 'text-2xl' : 'text-lg'} font-black text-slate-900 dark:text-white`}>{vegName(veg)}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t('guide_credit', language)}</p>
            </div>
          </div>

          {language === 'ta' && guide && (
            <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 rounded-xl px-3 py-2">{t('guide_ta_note', language)}</p>
          )}

          {sections.length === 0 && (
            <p className="text-sm text-slate-500 dark:text-slate-400">{t('guide_empty', language)}</p>
          )}

          {sections.map((s, i) => (
            <details
              key={s.key}
              open={i === 0}
              className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm"
            >
              <summary className="flex items-center justify-between gap-2 cursor-pointer list-none px-4 py-3 font-black text-emerald-800 dark:text-emerald-300">
                <span className={big ? 'text-lg' : 'text-base'}>{t(`guide_${s.key}`, language)}</span>
                <ChevronDown className="w-4 h-4 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <div className={`px-4 pb-4 ${big ? 'text-base' : 'text-sm'} leading-relaxed text-slate-700 dark:text-slate-200`}>
                <GuideText text={language === 'si' ? s.si : s.en} />
                {(s.key === 'pests' || s.key === 'diseases') && (
                  <p className="mt-3 text-xs font-bold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 rounded-xl px-3 py-2">
                    ⚠️ {t('guide_pesticide_note', language)}
                  </p>
                )}
              </div>
            </details>
          ))}

          {sourceUrl && (
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              <ExternalLink className="w-4 h-4" />
              {t('guide_source', language)}
            </a>
          )}
        </div>
      )}
    </section>
  );
};
