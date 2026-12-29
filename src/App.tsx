import React, { useState, useMemo, useEffect, useRef } from 'react';
import { App as CapacitorApp } from '@capacitor/app';
import { Language, Category, Vegetable, ShoppingItem, ForecastBundle } from './types';
import { MOCK_VEGETABLES } from './data/mockData';
import { Header, AppView } from './components/Header';
import { WeatherForecast } from './components/WeatherForecast';
import { CropGuide } from './components/CropGuide';
import { TopMoversTicker } from './components/TopMoversTicker';
import { CategoryFilter } from './components/CategoryFilter';
import { PriceTable } from './components/PriceTable';
import { MarketComparison } from './components/MarketComparison';
import { PriceTrendChart } from './components/PriceTrendChart';
import { ShoppingListDrawer } from './components/ShoppingListDrawer';
import { AboutDataModal } from './components/AboutDataModal';
import { Footer } from './components/Footer';
import { LegalPage } from './components/LegalPage';
import { LEGAL_DOCS, type LegalDoc } from './utils/legal';
import { daysSince, forecastFor, formatReportDate, getDisplayPrice } from './utils/formatters';
import { t } from './utils/translations';
import { DATA_BASE_URL } from './utils/dataSource';
import { isNative } from './utils/native';
import { ArrowRightLeft, AlertTriangle } from 'lucide-react';

// Show a warning when the newest official prices are older than this many days
const STALE_AFTER_DAYS = 2;

// #privacy, #terms, #cookies open the legal pages, so they can be linked to
const legalDocFromHash = (): LegalDoc | null => {
  const hash = window.location.hash.slice(1);
  return (LEGAL_DOCS as string[]).includes(hash) ? (hash as LegalDoc) : null;
};

interface PriceMeta {
  report_date?: string;
  label_si?: string;
  markets?: Record<string, string>;
}

export function App() {
  // Global App States
  const [view, setView] = useState<AppView>('prices');
  const [language, setLanguage] = useState<Language>('si');
  const [selectedMarketId, setSelectedMarketId] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isAccessibilityMode, setIsAccessibilityMode] = useState<boolean>(false);

  // Modals & Panels State
  const [isShoppingListOpen, setIsShoppingListOpen] = useState<boolean>(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState<boolean>(false);
  const [legalDoc, setLegalDoc] = useState<LegalDoc | null>(legalDocFromHash);

  useEffect(() => {
    const onHashChange = () => setLegalDoc(legalDocFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const closeLegal = () => {
    history.replaceState(null, '', window.location.pathname + window.location.search);
    setLegalDoc(null);
  };

  // Screen readers pick the voice from <html lang>
  useEffect(() => { document.documentElement.lang = language; }, [language]);

  // Selected Vegetable for Detailed Views (Trends / Compare)
  const [trendVeg, setTrendVeg] = useState<Vegetable | null>(null);
  const [compareVeg, setCompareVeg] = useState<Vegetable | null>(null);
  const [showCompareSection, setShowCompareSection] = useState<boolean>(false);

  // Dynamic Data States
  const [vegetables, setVegetables] = useState<Vegetable[]>(MOCK_VEGETABLES);
  const [shoppingItems, setShoppingItems] = useState<ShoppingItem[]>([]);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [meta, setMeta] = useState<PriceMeta | null>(null);
  const [forecasts, setForecasts] = useState<ForecastBundle | null>(null);

  // Filtered Vegetables
  const filteredVegetables = useMemo(() => {
    return vegetables.filter((veg) => {
      // Category filter
      if (selectedCategory !== 'all' && veg.category !== selectedCategory) {
        return false;
      }
      // Search filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchSi = veg.name_si.toLowerCase().includes(query);
        const matchEn = veg.name_en.toLowerCase().includes(query);
        const matchTa = veg.name_ta.toLowerCase().includes(query);
        if (!matchSi && !matchEn && !matchTa) return false;
      }
      return true;
    });
  }, [vegetables, selectedCategory, searchQuery]);

  // Handlers for Shopping List
  const handleAddToShoppingList = (veg: Vegetable) => {
    const existing = shoppingItems.find(i => i.vegetable_id === veg.id);
    if (existing) {
      setShoppingItems(shoppingItems.filter(i => i.vegetable_id !== veg.id));
    } else {
      const priceRecord = getDisplayPrice(veg, selectedMarketId, language);
      if (!priceRecord) return;

      const newItem: ShoppingItem = {
        vegetable_id: veg.id,
        name_si: veg.name_si,
        name_en: veg.name_en,
        name_ta: veg.name_ta,
        unit: veg.unit,
        quantity: 1, // default 1kg
        pricePerUnit: priceRecord.price_retail_avg
      };
      setShoppingItems([...shoppingItems, newItem]);
    }
  };

  const handleUpdateQuantity = (vegId: string, quantity: number) => {
    setShoppingItems(
      shoppingItems.map(item => item.vegetable_id === vegId ? { ...item, quantity } : item)
    );
  };

  const handleRemoveShoppingItem = (vegId: string) => {
    setShoppingItems(shoppingItems.filter(item => item.vegetable_id !== vegId));
  };

  // Price forecasts are optional: a missing or broken forecasts.json just hides them
  const fetchForecasts = async () => {
    try {
      const res = await fetch(`${DATA_BASE_URL}/forecasts.json?t=${Date.now()}`);
      setForecasts(res.ok ? await res.json() : null);
    } catch {
      setForecasts(null);
    }
  };

  // Fetch live prices from public JSON endpoint or scraper sync
  const fetchLivePrices = async () => {
    fetchForecasts();
    try {
      const [res, metaRes] = await Promise.all([
        fetch(`${DATA_BASE_URL}/prices.json?t=${Date.now()}`),
        fetch(`${DATA_BASE_URL}/meta.json?t=${Date.now()}`)
      ]);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setVegetables(data);
        }
      }
      if (metaRes.ok) {
        setMeta(await metaRes.json());
      }
    } catch (e) {
      console.warn('Could not load published prices, using bundled data', e);
    }
  };

  React.useEffect(() => {
    fetchLivePrices();
  }, []);

  // Re-fetch the published JSON (the data itself is updated by the scheduled scraper)
  const handleRefreshData = async () => {
    setIsRefreshing(true);
    await fetchLivePrices();
    setTimeout(() => setIsRefreshing(false), 800);
  };

  // Android back button and Escape: close the topmost open panel first; back also returns to prices, then leaves the app
  const closeTopPanel = useRef<(includeView?: boolean) => boolean>(() => false);
  closeTopPanel.current = (includeView = true) => {
    if (legalDoc) { closeLegal(); return true; }
    if (isShoppingListOpen) { setIsShoppingListOpen(false); return true; }
    if (isAboutModalOpen) { setIsAboutModalOpen(false); return true; }
    if (trendVeg) { setTrendVeg(null); return true; }
    if (includeView && view !== 'prices') { setView('prices'); return true; }
    return false;
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') closeTopPanel.current(false); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!isNative) return;
    const listener = CapacitorApp.addListener('backButton', () => {
      if (!closeTopPanel.current()) CapacitorApp.exitApp();
    });
    return () => { listener.then(l => l.remove()); };
  }, []);

  const isStale = !!meta?.report_date && daysSince(meta.report_date) > STALE_AFTER_DAYS;
  const availableMarketIds = meta?.markets ? Object.keys(meta.markets) : null;

  return (
    <div className={`min-h-screen bg-slate-100 dark:bg-slate-950 flex flex-col font-sinhala transition-colors duration-200 ${
      isAccessibilityMode ? 'text-lg tracking-wide bg-amber-50/20' : ''
    }`}>
      
      {/* Header Bar */}
      <Header
        view={view}
        setView={setView}
        language={language}
        setLanguage={setLanguage}
        selectedMarketId={selectedMarketId}
        setSelectedMarketId={setSelectedMarketId}
        availableMarketIds={availableMarketIds}
        shoppingListCount={shoppingItems.length}
        onOpenShoppingList={() => setIsShoppingListOpen(true)}
        onOpenAbout={() => setIsAboutModalOpen(true)}
        onRefreshData={handleRefreshData}
        isRefreshing={isRefreshing}
        lastUpdatedTime={meta?.report_date ? formatReportDate(meta.report_date, language) : t('loading_prices', language)}
        isAccessibilityMode={isAccessibilityMode}
        setIsAccessibilityMode={setIsAccessibilityMode}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">

        {view === 'weather' ? (
          <WeatherForecast language={language} isAccessibilityMode={isAccessibilityMode} />
        ) : view === 'guides' ? (
          <CropGuide vegetables={vegetables} language={language} isAccessibilityMode={isAccessibilityMode} />
        ) : (<>

        {isStale && meta?.report_date && (
          <div className="mb-4 flex items-start gap-2 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-800 rounded-2xl px-4 py-3 text-sm">
            <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{t('stale_warning', language).replace('{date}', formatReportDate(meta.report_date, language))}</span>
          </div>
        )}
        
        {/* Top Movers Highlight Ticker Strip */}
        <TopMoversTicker
          vegetables={vegetables}
          selectedMarketId={selectedMarketId}
          language={language}
          onSelectVegetable={(veg) => setTrendVeg(veg)}
        />

        {/* Category Filters & Search */}
        <CategoryFilter
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          language={language}
          totalCount={filteredVegetables.length}
        />

        {/* Active Trend Chart Modal/Inline Section */}
        {trendVeg && (
          <PriceTrendChart
            vegetable={trendVeg}
            language={language}
            forecast={forecastFor(forecasts, trendVeg)}
            onClose={() => setTrendVeg(null)}
          />
        )}

        {/* Market Comparison Toggle / Section */}
        <div className="mb-6 flex justify-between items-center bg-emerald-900/10 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-500/20">
          <div className="flex items-center gap-2">
            <ArrowRightLeft className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span className="font-bold text-sm text-slate-800 dark:text-slate-100">
              {t('compare_matrix_title', language)}
            </span>
          </div>
          <button
            onClick={() => setShowCompareSection(!showCompareSection)}
            className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow transition-all"
          >
            {showCompareSection ? t('hide', language) : t('compare_show', language)}
          </button>
        </div>

        {showCompareSection && (
          <MarketComparison
            vegetables={vegetables}
            initialVegetable={compareVeg || undefined}
            language={language}
          />
        )}

        {/* Main Vegetable Price Table & Card Grid */}
        <PriceTable
          vegetables={filteredVegetables}
          selectedMarketId={selectedMarketId}
          language={language}
          onAddToShoppingList={handleAddToShoppingList}
          onSelectTrend={(veg) => setTrendVeg(veg)}
          onSelectCompare={(veg) => {
            setCompareVeg(veg);
            setShowCompareSection(true);
          }}
          shoppingListIds={shoppingItems.map(i => i.vegetable_id)}
        />

        </>)}
      </main>

      {/* Slide-over Shopping List Drawer */}
      <ShoppingListDrawer
        isOpen={isShoppingListOpen}
        onClose={() => setIsShoppingListOpen(false)}
        items={shoppingItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveShoppingItem}
        onClearList={() => setShoppingItems([])}
        language={language}
        selectedMarketId={selectedMarketId}
      />

      {/* Data Provenance & Methodology Modal */}
      <AboutDataModal
        isOpen={isAboutModalOpen}
        onClose={() => setIsAboutModalOpen(false)}
        language={language}
      />

      <LegalPage doc={legalDoc} onClose={closeLegal} />

      {/* App Footer */}
      <Footer
        language={language}
        onOpenAbout={() => setIsAboutModalOpen(true)}
      />

    </div>
  );
}

export default App;
