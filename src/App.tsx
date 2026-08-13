import React, { useState, useMemo } from 'react';
import { Language, Category, Vegetable, ShoppingItem, PriceAlert, UserReport } from './types';
import { MOCK_VEGETABLES, INITIAL_USER_REPORTS, MARKETS } from './data/mockData';
import { Header } from './components/Header';
import { TopMoversTicker } from './components/TopMoversTicker';
import { CategoryFilter } from './components/CategoryFilter';
import { PriceTable } from './components/PriceTable';
import { MarketComparison } from './components/MarketComparison';
import { PriceTrendChart } from './components/PriceTrendChart';
import { ShoppingListDrawer } from './components/ShoppingListDrawer';
import { PriceAlertModal } from './components/PriceAlertModal';
import { ReportPriceModal } from './components/ReportPriceModal';
import { UserReportsFeed } from './components/UserReportsFeed';
import { AboutDataModal } from './components/AboutDataModal';
import { Footer } from './components/Footer';
import { formatPrice } from './utils/formatters';
import { Sparkles, ArrowRightLeft, LineChart, ShieldCheck, MapPin } from 'lucide-react';

export function App() {
  // Global App States
  const [language, setLanguage] = useState<Language>('si');
  const [selectedMarketId, setSelectedMarketId] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isAccessibilityMode, setIsAccessibilityMode] = useState<boolean>(false);
  const [officialOnlyFilter, setOfficialOnlyFilter] = useState<boolean>(false);

  // Modals & Panels State
  const [isShoppingListOpen, setIsShoppingListOpen] = useState<boolean>(false);
  const [isAlertsOpen, setIsAlertsOpen] = useState<boolean>(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState<boolean>(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState<boolean>(false);
  
  // Selected Vegetable for Detailed Views (Trends / Compare)
  const [trendVeg, setTrendVeg] = useState<Vegetable | null>(null);
  const [compareVeg, setCompareVeg] = useState<Vegetable | null>(null);
  const [showCompareSection, setShowCompareSection] = useState<boolean>(false);

  // Dynamic Data States
  const [vegetables, setVegetables] = useState<Vegetable[]>(MOCK_VEGETABLES);
  const [shoppingItems, setShoppingItems] = useState<ShoppingItem[]>([]);
  const [activeAlerts, setActiveAlerts] = useState<PriceAlert[]>([
    {
      id: 'alert-1',
      vegetable_id: 'carrot',
      vegetable_name_si: 'කැරට්',
      target_price: 240,
      market_id: 'pettah',
      market_name_si: 'පිටකොටුව',
      condition: 'below',
      notify_channel: 'whatsapp',
      contact: '077 890 1234',
      active: true,
      created_at: 'අද පෙ.ව. 08:30'
    }
  ]);
  const [userReports, setUserReports] = useState<UserReport[]>(INITIAL_USER_REPORTS);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [lastUpdatedTime, setLastUpdatedTime] = useState<string>('අද පෙ.ව. 11:30');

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
      const priceRecord = selectedMarketId === 'all' 
        ? veg.prices[0] 
        : (veg.prices.find(p => p.market_id === selectedMarketId) || veg.prices[0]);

      const newItem: ShoppingItem = {
        vegetable_id: veg.id,
        name_si: veg.name_si,
        name_en: veg.name_en,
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

  // Handlers for Price Alerts
  const handleCreateAlert = (newAlert: PriceAlert) => {
    setActiveAlerts([newAlert, ...activeAlerts]);
  };

  const handleDeleteAlert = (alertId: string) => {
    setActiveAlerts(activeAlerts.filter(a => a.id !== alertId));
  };

  // Handlers for Crowdsourced Spot Price Reports
  const handleAddUserReport = (newReport: UserReport) => {
    setUserReports([newReport, ...userReports]);
  };

  const handleUpvoteReport = (reportId: string) => {
    setUserReports(
      userReports.map(rep => rep.id === reportId ? { ...rep, upvotes: rep.upvotes + 1 } : rep)
    );
  };

  // Fetch live prices from public JSON endpoint or scraper sync
  const fetchLivePrices = async () => {
    try {
      const res = await fetch(`/data/prices.json?t=${Date.now()}`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setVegetables(data);
        }
      }
    } catch (e) {
      console.log('Using default mock data', e);
    }
  };

  React.useEffect(() => {
    fetchLivePrices();
  }, []);

  // Live Hourly Refresh Logic
  const handleRefreshData = async () => {
    setIsRefreshing(true);
    await fetchLivePrices();
    setTimeout(() => {
      setIsRefreshing(false);
      const now = new Date();
      const hours = now.getHours() > 12 ? now.getHours() - 12 : (now.getHours() === 0 ? 12 : now.getHours());
      const period = now.getHours() >= 12 ? 'ප.ව.' : 'පෙ.ව.';
      const timeStr = `අද ${period} ${hours}:${now.getMinutes() < 10 ? '0' : ''}${now.getMinutes()}`;
      setLastUpdatedTime(timeStr);
    }, 800);
  };

  return (
    <div className={`min-h-screen bg-slate-100 dark:bg-slate-950 flex flex-col font-sinhala transition-colors duration-200 ${
      isAccessibilityMode ? 'text-lg tracking-wide bg-amber-50/20' : ''
    }`}>
      
      {/* Header Bar */}
      <Header
        language={language}
        setLanguage={setLanguage}
        selectedMarketId={selectedMarketId}
        setSelectedMarketId={setSelectedMarketId}
        shoppingListCount={shoppingItems.length}
        activeAlertsCount={activeAlerts.length}
        onOpenShoppingList={() => setIsShoppingListOpen(true)}
        onOpenAlerts={() => setIsAlertsOpen(true)}
        onOpenAbout={() => setIsAboutModalOpen(true)}
        onOpenReportModal={() => setIsReportModalOpen(true)}
        onRefreshData={handleRefreshData}
        isRefreshing={isRefreshing}
        lastUpdatedTime={lastUpdatedTime}
        isAccessibilityMode={isAccessibilityMode}
        setIsAccessibilityMode={setIsAccessibilityMode}
        officialOnlyFilter={officialOnlyFilter}
        setOfficialOnlyFilter={setOfficialOnlyFilter}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        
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
            onClose={() => setTrendVeg(null)}
          />
        )}

        {/* Market Comparison Toggle / Section */}
        <div className="mb-6 flex justify-between items-center bg-emerald-900/10 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-500/20">
          <div className="flex items-center gap-2">
            <ArrowRightLeft className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span className="font-bold text-sm text-slate-800 dark:text-slate-100">
              වෙළඳපොලවල් සංසන්දන පුවරුව (Market Comparison Matrix)
            </span>
          </div>
          <button
            onClick={() => setShowCompareSection(!showCompareSection)}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow transition-all"
          >
            {showCompareSection ? 'සඟවන්න' : 'සංසන්දනය බලන්න'}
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
          onSetAlert={(veg) => {
            setIsAlertsOpen(true);
          }}
          onSelectTrend={(veg) => setTrendVeg(veg)}
          onSelectCompare={(veg) => {
            setCompareVeg(veg);
            setShowCompareSection(true);
          }}
          shoppingListIds={shoppingItems.map(i => i.vegetable_id)}
          officialOnlyFilter={officialOnlyFilter}
        />

        {/* Crowdsourced User Spot Reports Feed */}
        {!officialOnlyFilter && (
          <UserReportsFeed
            reports={userReports}
            onUpvoteReport={handleUpvoteReport}
            onOpenReportModal={() => setIsReportModalOpen(true)}
            language={language}
          />
        )}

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

      {/* Price Alert Subscription Modal */}
      <PriceAlertModal
        isOpen={isAlertsOpen}
        onClose={() => setIsAlertsOpen(false)}
        vegetables={vegetables}
        activeAlerts={activeAlerts}
        onCreateAlert={handleCreateAlert}
        onDeleteAlert={handleDeleteAlert}
        language={language}
      />

      {/* Crowdsourced Spot Price Submission Modal */}
      <ReportPriceModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        vegetables={vegetables}
        onSubmitReport={handleAddUserReport}
        language={language}
      />

      {/* Data Provenance & Methodology Modal */}
      <AboutDataModal
        isOpen={isAboutModalOpen}
        onClose={() => setIsAboutModalOpen(false)}
        language={language}
      />

      {/* App Footer */}
      <Footer
        language={language}
        onOpenAbout={() => setIsAboutModalOpen(true)}
      />

    </div>
  );
}

export default App;
