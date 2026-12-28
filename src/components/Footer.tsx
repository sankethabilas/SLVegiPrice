import React from 'react';
import { Language } from '../types';
import { ShieldCheck, Heart, ExternalLink } from 'lucide-react';
import { t } from '../utils/translations';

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
            <h3 className="text-lg font-black text-white">
              {t('app_title', language)}
            </h3>
            <span className="text-xs bg-emerald-800 text-emerald-200 px-2 py-0.5 rounded-full border border-emerald-700">
              v1.0
            </span>
          </div>
          <p className="text-xs max-w-lg text-emerald-300/80">
            {t('footer_provenance', language)}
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
          
          <div className="text-emerald-400 text-[11px] flex items-center gap-1">
            <span>{t('footer_rights', language)}</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
