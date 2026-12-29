import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BackHandler, Pressable, RefreshControl, ScrollView, ScrollViewInstance, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  useFonts,
  NotoSansSinhala_400Regular,
  NotoSansSinhala_500Medium,
  NotoSansSinhala_600SemiBold,
  NotoSansSinhala_700Bold,
  NotoSansSinhala_800ExtraBold,
  NotoSansSinhala_900Black,
} from '@expo-google-fonts/noto-sans-sinhala';
import { AlertTriangle, ArrowRightLeft } from 'lucide-react-native';
import { Category, daysSince, ForecastBundle, forecastFor, formatReportDate, getDisplayPrice, Language, ShoppingItem, t, Vegetable } from './src/shared';
import { BUNDLED_META, BUNDLED_VEGETABLES, fetchForecasts, fetchPublishedPrices, PriceMeta } from './src/data';
import { alpha, colors, shadow } from './src/theme';
import { TextScaleContext, Txt } from './src/components/Txt';
import { AppView, Header } from './src/components/Header';
import { WeatherForecast } from './src/components/WeatherForecast';
import { CropGuide } from './src/components/CropGuide';
import { TopMoversTicker } from './src/components/TopMoversTicker';
import { CategoryFilter } from './src/components/CategoryFilter';
import { PriceTable } from './src/components/PriceTable';
import { MarketComparison } from './src/components/MarketComparison';
import { PriceTrendChart } from './src/components/PriceTrendChart';
import { ShoppingListDrawer } from './src/components/ShoppingListDrawer';
import { AboutDataModal } from './src/components/AboutDataModal';
import { Footer } from './src/components/Footer';

// Show a warning when the newest official prices are older than this many days
const STALE_AFTER_DAYS = 2;

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    NotoSansSinhala_400Regular,
    NotoSansSinhala_500Medium,
    NotoSansSinhala_600SemiBold,
    NotoSansSinhala_700Bold,
    NotoSansSinhala_800ExtraBold,
    NotoSansSinhala_900Black,
  });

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

  // Selected Vegetable for Detailed Views (Trends / Compare)
  const [trendVeg, setTrendVeg] = useState<Vegetable | null>(null);
  const [compareVeg, setCompareVeg] = useState<Vegetable | null>(null);
  const [showCompareSection, setShowCompareSection] = useState<boolean>(false);

  // Dynamic Data States (start from the prices bundled at build time)
  const [vegetables, setVegetables] = useState<Vegetable[]>(BUNDLED_VEGETABLES);
  const [shoppingItems, setShoppingItems] = useState<ShoppingItem[]>([]);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [meta, setMeta] = useState<PriceMeta | null>(BUNDLED_META);
  const [forecasts, setForecasts] = useState<ForecastBundle | null>(null);

  const scrollRef = useRef<ScrollViewInstance>(null);
  const compareY = useRef(0);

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
        quantity: 1,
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

  // Fetch the prices the scheduled scraper publishes
  const fetchLivePrices = async () => {
    fetchForecasts().then(setForecasts);
    try {
      const { vegetables: live, meta: liveMeta } = await fetchPublishedPrices();
      if (live) setVegetables(live);
      if (liveMeta) setMeta(liveMeta);
    } catch (e) {
      console.warn('Could not load published prices, using bundled data', e);
    }
  };

  useEffect(() => {
    fetchLivePrices();
  }, []);

  // Android back button: weather and guides views return to prices instead of closing the app
  useEffect(() => {
    if (view === 'prices') return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setView('prices');
      return true;
    });
    return () => sub.remove();
  }, [view]);

  useEffect(() => {
    if (fontsLoaded || fontError) SplashScreen.hideAsync();
  }, [fontsLoaded, fontError]);

  const handleRefreshData = async () => {
    setIsRefreshing(true);
    await fetchLivePrices();
    setTimeout(() => setIsRefreshing(false), 800);
  };

  const isStale = !!meta?.report_date && daysSince(meta.report_date) > STALE_AFTER_DAYS;
  const availableMarketIds = meta?.markets ? Object.keys(meta.markets) : null;

  if (!fontsLoaded && !fontError) return null;

  return (
    <SafeAreaProvider>
      <TextScaleContext.Provider value={isAccessibilityMode ? 1.15 : 1}>
        <StatusBar style="light" />
        <View style={[styles.screen, isAccessibilityMode && { backgroundColor: '#fffcf3' }]}>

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
            onRefreshData={handleRefreshData}
            isRefreshing={isRefreshing}
            lastUpdatedTime={meta?.report_date ? formatReportDate(meta.report_date, language) : t('loading_prices', language)}
            isAccessibilityMode={isAccessibilityMode}
            setIsAccessibilityMode={setIsAccessibilityMode}
          />

          <ScrollView
            ref={scrollRef}
            keyboardShouldPersistTaps="handled"
            refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={handleRefreshData} colors={[colors.emerald[600]]} tintColor={colors.emerald[600]} />}
          >
            <View style={styles.main}>
              {view === 'weather' ? (
                <WeatherForecast language={language} />
              ) : view === 'guides' ? (
                <CropGuide vegetables={vegetables} language={language} />
              ) : (
                <>
                  {isStale && meta?.report_date && (
                    <View style={styles.staleWarning}>
                      <AlertTriangle size={16} color={colors.amber[900]} style={{ marginTop: 2 }} />
                      <Txt size={13} color={colors.amber[900]} style={{ flex: 1 }}>
                        {t('stale_warning', language).replace('{date}', formatReportDate(meta.report_date, language))}
                      </Txt>
                    </View>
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
                  />

                  {/* Market Comparison Toggle / Section */}
                  <View style={styles.compareToggle} onLayout={e => { compareY.current = e.nativeEvent.layout.y; }}>
                    <View style={[styles.row, { flex: 1 }]}>
                      <ArrowRightLeft size={20} color={colors.emerald[600]} />
                      <Txt size={13} weight="bold" color={colors.slate[800]} style={{ flex: 1 }}>
                        {t('compare_matrix_title', language)}
                      </Txt>
                    </View>
                    <Pressable onPress={() => setShowCompareSection(!showCompareSection)} style={styles.compareButton}>
                      <Txt size={12} weight="bold" color={colors.white}>
                        {showCompareSection ? t('hide', language) : t('compare_show', language)}
                      </Txt>
                    </Pressable>
                  </View>

                  {showCompareSection && (
                    <MarketComparison
                      vegetables={vegetables}
                      initialVegetable={compareVeg || undefined}
                      language={language}
                    />
                  )}

                  {/* Main Vegetable Price Cards & Table */}
                  <PriceTable
                    vegetables={filteredVegetables}
                    selectedMarketId={selectedMarketId}
                    language={language}
                    onAddToShoppingList={handleAddToShoppingList}
                    onSelectTrend={(veg) => setTrendVeg(veg)}
                    onSelectCompare={(veg) => {
                      setCompareVeg(veg);
                      setShowCompareSection(true);
                      scrollRef.current?.scrollTo({ y: compareY.current, animated: true });
                    }}
                    shoppingListIds={shoppingItems.map(i => i.vegetable_id)}
                  />
                </>
              )}
            </View>

            {/* App Footer */}
            <Footer language={language} onOpenAbout={() => setIsAboutModalOpen(true)} />
          </ScrollView>

          {/* Price trend sheet (Android back button closes it) */}
          <PriceTrendChart vegetable={trendVeg} language={language} forecast={trendVeg ? forecastFor(forecasts, trendVeg) : undefined} onClose={() => setTrendVeg(null)} />

          {/* Shopping List */}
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
        </View>
      </TextScaleContext.Provider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.slate[100] },
  main: { paddingHorizontal: 16, paddingTop: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  staleWarning: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: colors.amber[50],
    borderWidth: 1,
    borderColor: colors.amber[300],
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
  },
  compareToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    backgroundColor: alpha(colors.emerald[900], 0.1),
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: alpha(colors.emerald[500], 0.2),
    marginBottom: 24,
  },
  compareButton: { paddingHorizontal: 14, paddingVertical: 8, backgroundColor: colors.emerald[600], borderRadius: 12, ...shadow.md },
});
