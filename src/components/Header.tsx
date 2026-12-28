import React, { useState } from 'react';
import { Language, Market } from '../types';
import { MARKETS } from '../data/mockData';
import { ShoppingBag, Bell, RefreshCw, ChevronDown, Sparkles, Eye, Database, CloudRain, Sprout, Tag, User, LogOut } from 'lucide-react';
import { t } from '../utils/translations';
import { localized } from '../utils/formatters';
import { authClient } from '../utils/auth';
import { AuthModal } from './AuthModal';

export type AppView = 'prices' | 'weather' | 'guides';

interface HeaderProps {
  view: AppView;
  setView: (view: AppView) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  selectedMarketId: string;
  setSelectedMarketId: (marketId: string) => void;
  // Markets with published prices (from meta.json); null until it has loaded
  availableMarketIds: string[] | null;
  shoppingListCount: number;
  onOpenShoppingList: () => void;
  onOpenAbout: () => void;
  onRefreshData: () => void;
  isRefreshing: boolean;
  lastUpdatedTime: string;
  isAccessibilityMode: boolean;
  setIsAccessibilityMode: (val: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  view,
  setView,
  language,
  setLanguage,
  selectedMarketId,
  setSelectedMarketId,
  availableMarketIds,
  shoppingListCount,
  onOpenShoppingList,
  onOpenAbout,
  onRefreshData,
  isRefreshing,
  lastUpdatedTime,
  isAccessibilityMode,
  setIsAccessibilityMode
}) => {
  const [isMarketDropdownOpen, setIsMarketDropdownOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const selectedMarket = MARKETS.find(m => m.id === selectedMarketId);
  const markets = availableMarketIds ? MARKETS.filter(m => availableMarketIds.includes(m.id)) : MARKETS;

  return (
    <header className="pt-[env(safe-area-inset-top)] bg-emerald-950 text-white shadow-xl sticky top-0 z-40 border-b border-emerald-800/80 font-sinhala">
      
      {/* Top Banner: Status + Refresh */}
      <div className="bg-emerald-900/90 text-emerald-200 text-xs py-1.5 px-4 flex flex-wrap justify-between items-center border-b border-emerald-800 gap-2">
        <div className="flex items-center gap-2">
          {/* Live pulse dot */}
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="font-semibold text-[11px] font-sinhala">
            {t('live_status', language)}: <strong className="text-white">{lastUpdatedTime}</strong>
          </span>

          {/* MongoDB badge */}
          <span className="bg-emerald-800/90 text-amber-300 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-emerald-600/80 flex items-center gap-1">
            <Database className="w-3 h-3 text-emerald-400" />
            MongoDB Time-Series
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Accessibility Large Text Toggle */}
          <button
            onClick={() => setIsAccessibilityMode(!isAccessibilityMode)}
            className={`px-2 py-0.5 rounded-md text-[11px] font-bold border transition-colors flex items-center gap-1 ${
              isAccessibilityMode ? 'bg-amber-400 text-emerald-950 border-amber-300' : 'bg-emerald-800/70 text-emerald-200 border-emerald-700'
            }`}
            title={t('large_text_mode', language)}
          >
            <Eye className="w-3 h-3" />
            <span>{isAccessibilityMode ? t('large_text_on', language) : t('normal_text', language)}</span>
          </button>

          {/* Refresh button */}
          <button
            onClick={onRefreshData}
            disabled={isRefreshing}
            className="flex items-center gap-1 text-[11px] text-emerald-300 hover:text-white transition-colors"
          >
            <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin text-amber-400' : ''}`} />
            <span>{t('refresh_now', language)}</span>
          </button>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-gradient-to-tr from-amber-400 to-amber-500 rounded-2xl flex items-center justify-center text-2xl shadow-lg border border-amber-300/40 transform hover:scale-105 transition-transform">
            🥗
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl md:text-2xl font-black text-white tracking-tight font-sinhala">
                {t('app_title', language)}
              </h1>
              <span className="hidden sm:inline-block bg-amber-400/20 text-amber-300 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-amber-400/40 uppercase">
                {t('hourly_badge', language)}
              </span>
            </div>
            <p className="text-xs text-emerald-300/90 font-sinhala hidden md:block">
              {t('subtitle', language)}
            </p>
          </div>
        </div>

        {/* Market Switcher Dropdown (prices only) */}
        <div className={`relative ${view !== 'prices' ? 'invisible' : ''}`}>
          <button
            onClick={() => setIsMarketDropdownOpen(!isMarketDropdownOpen)}
            className="bg-emerald-900/90 hover:bg-emerald-800 text-white text-xs font-bold px-3 py-2 rounded-xl border border-emerald-700/80 flex items-center gap-2 shadow-inner transition-colors"
          >
            <span className="text-amber-400">📍</span>
            <span className="max-w-[130px] md:max-w-none truncate font-sinhala">
              {selectedMarketId === 'all' ? t('all_markets', language) : localized(selectedMarket, 'name', language)}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-emerald-400" />
          </button>

          {isMarketDropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-emerald-700/80 rounded-2xl shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-3 py-1.5 text-[10px] font-extrabold text-emerald-400 uppercase tracking-wider font-sinhala border-b border-emerald-800">
                {t('selected_market', language)}
              </div>
              <button
                onClick={() => { setSelectedMarketId('all'); setIsMarketDropdownOpen(false); }}
                className={`w-full text-left px-4 py-2 text-xs font-bold font-sinhala transition-colors ${
                  selectedMarketId === 'all' ? 'bg-emerald-800 text-amber-300' : 'text-slate-200 hover:bg-emerald-900/60'
                }`}
              >
                {t('all_markets', language)}
              </button>
              {markets.map((market) => (
                <button
                  key={market.id}
                  onClick={() => { setSelectedMarketId(market.id); setIsMarketDropdownOpen(false); }}
                  className={`w-full text-left px-4 py-2 text-xs font-sinhala transition-colors flex justify-between items-center ${
                    selectedMarketId === market.id ? 'bg-emerald-800 text-amber-300 font-bold' : 'text-slate-200 hover:bg-emerald-900/60'
                  }`}
                >
                  <span>{localized(market, 'name', language)}</span>
                  {market.isMajorHub && (
                    <span className="text-[9px] bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded font-sans">
                      {t('major_hub', language)}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Utility Buttons */}
        <div className="flex items-center gap-2">
          
          {/* Language Toggle Pills */}
          <div className="hidden lg:flex items-center bg-emerald-900/80 p-1 rounded-xl border border-emerald-700/80">
            {(['si', 'en', 'ta'] as Language[]).map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                  language === lang
                    ? 'bg-amber-400 text-emerald-950 shadow-md'
                    : 'text-emerald-300 hover:text-white'
                }`}
              >
                {lang === 'si' ? 'සිංහල' : lang === 'en' ? 'EN' : 'தமிழ்'}
              </button>
            ))}
          </div>

          {/* Report Price Spot Button */}
          {/* Crowdsourced reports are not live yet (plan Phase 4) */}
          <button
            disabled
            className="bg-amber-400/40 text-emerald-950/70 text-xs font-black px-3 py-2 rounded-xl flex items-center gap-1.5 cursor-not-allowed"
            title={`${t('nav_report', language)} (${t('coming_soon', language)})`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline font-sinhala">{t('nav_report', language)}</span>
            <span className="hidden sm:inline text-[9px] bg-emerald-950/20 px-1.5 py-0.5 rounded-full">{t('coming_soon', language)}</span>
          </button>

          {/* Price Alerts Bell Button */}
          {/* Price alerts are not live yet (plan Phase 4) */}
          <button
            disabled
            className="p-2 bg-emerald-900/50 text-emerald-200/50 rounded-xl border border-emerald-700/50 cursor-not-allowed"
            title={`${t('alerts_title', language)} (${t('coming_soon', language)})`}
            aria-label={`${t('alerts_title', language)} (${t('coming_soon', language)})`}
          >
            <Bell className="w-4 h-4" />
          </button>

          {/* Account: sign in, or the signed-in user's menu */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
                aria-expanded={isAccountMenuOpen}
                aria-label={t('auth_account', language)}
                title={user.name}
                className="w-9 h-9 rounded-xl border border-amber-400/70 bg-emerald-900/90 overflow-hidden flex items-center justify-center text-amber-300 font-black text-sm"
              >
                {user.image ? <img src={user.image} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" /> : user.name.charAt(0).toUpperCase()}
              </button>
              {isAccountMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-emerald-950 border border-emerald-800 rounded-2xl shadow-2xl p-3 z-50">
                  <p className="font-bold text-white truncate">{user.name}</p>
                  <p className="text-xs text-emerald-300 truncate mb-3">{user.email}</p>
                  <button
                    onClick={() => { setIsAccountMenuOpen(false); authClient.signOut(); }}
                    className="w-full flex items-center justify-center gap-2 py-2 bg-emerald-900 hover:bg-emerald-800 text-emerald-100 text-sm font-bold rounded-xl border border-emerald-700"
                  >
                    <LogOut className="w-4 h-4" />
                    {t('auth_sign_out', language)}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => setIsAuthOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 bg-emerald-900/90 hover:bg-emerald-800 text-emerald-100 text-xs font-bold rounded-xl border border-emerald-700/80 transition-colors"
              aria-label={t('auth_sign_in', language)}
            >
              <User className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">{t('auth_sign_in', language)}</span>
            </button>
          )}

          {/* Shopping List Button */}
          <button
            onClick={onOpenShoppingList}
            className="p-2 bg-emerald-900/90 hover:bg-emerald-800 text-emerald-200 hover:text-white rounded-xl border border-emerald-700/80 relative transition-colors"
            title={t('shopping_title', language)}
          >
            <ShoppingBag className="w-4 h-4 text-amber-400" />
            {shoppingListCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-400 text-emerald-950 font-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {shoppingListCount}
              </span>
            )}
          </button>

        </div>

      </div>

      {/* Prices | Weather | Crop guides switch */}
      <div className="max-w-7xl mx-auto px-4 pb-3">
        <div className="grid grid-cols-3 sm:inline-grid gap-1 bg-emerald-900/80 p-1 rounded-2xl border border-emerald-700/80" role="tablist">
          {([
            { id: 'prices', icon: Tag, label: t('nav_prices', language) },
            { id: 'weather', icon: CloudRain, label: t('nav_weather', language) },
            { id: 'guides', icon: Sprout, label: t('nav_guides', language) }
          ] as const).map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              role="tab"
              aria-selected={view === id}
              onClick={() => setView(id)}
              className={`flex items-center justify-center gap-2 px-3 sm:px-5 py-2 rounded-xl text-sm font-black transition-all ${
                view === id ? 'bg-amber-400 text-emerald-950 shadow-md' : 'text-emerald-200 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} language={language} />
    </header>
  );
};
