import React from 'react';
import { Language } from '../types';
import { ShieldCheck } from 'lucide-react';
import { t } from '../utils/translations';
import { CONTACT_EMAIL, LEGAL_DOCS, OPERATOR_NAME } from '../utils/legal';

interface FooterProps {
  language: Language;
  onOpenAbout: () => void;
}

export const Footer: React.FC<FooterProps> = ({ language, onOpenAbout }) => {
  return (
    <footer className="bg-emerald-950 text-emerald-200/90 py-10 pb-[calc(2.5rem+env(safe-area-inset-bottom))] px-4 border-t border-emerald-800 font-sinhala">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand & Provenance Note */}
        <div className="space-y-2 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="text-2xl">🥗</span>
            <h2 className="text-lg font-black text-white">
              {t('app_title', language)}
            </h2>
            <span className="text-xs bg-emerald-800 text-emerald-200 px-2 py-0.5 rounded-full border border-emerald-700">
              v1.0
            </span>
          </div>
          <p className="text-xs max-w-lg text-emerald-300/80">
            {t('footer_provenance', language)}
          </p>
          <p className="text-xs max-w-lg text-emerald-300/80">
            {t('footer_not_affiliated', language)}
          </p>
          <p className="text-xs text-emerald-300/80">
            {t('footer_operator', language).replace('{name}', OPERATOR_NAME)} ·{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline hover:text-white">{CONTACT_EMAIL}</a>
          </p>
        </div>

        {/* Links & Attribution */}
        <div className="flex flex-col items-center md:items-end gap-3 text-xs">
          <button
            onClick={onOpenAbout}
            className="flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-bold"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{t('footer_sources_link', language)}</span>
          </button>
          
          <nav aria-label={t('footer_terms', language)} className="flex flex-wrap justify-center md:justify-end gap-x-4 gap-y-1">
            {LEGAL_DOCS.map((doc) => (
              <a key={doc} href={`#${doc}`} className="underline hover:text-white">
                {t(`footer_${doc}`, language)}
              </a>
            ))}
          </nav>

          <div className="text-emerald-400 text-[11px] flex items-center gap-1">
            <span>© {new Date().getFullYear()} {OPERATOR_NAME}. {t('footer_rights', language)}</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
