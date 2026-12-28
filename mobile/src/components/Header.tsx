import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bell, ChevronDown, CloudRain, Database, Eye, RefreshCw, ShoppingBag, Sparkles, Sprout, Tag, User } from 'lucide-react-native';
import { Language, localized, MARKETS, t } from '../shared';
import { alpha, colors, shadow } from '../theme';
import { SelectSheet } from './SelectSheet';
import { AuthSheet } from './AuthSheet';
import { authClient } from '../auth';
import { Txt } from './Txt';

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
  onRefreshData,
  isRefreshing,
  lastUpdatedTime,
  isAccessibilityMode,
  setIsAccessibilityMode
}) => {
  const insets = useSafeAreaInsets();
  const [isMarketPickerOpen, setIsMarketPickerOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const selectedMarket = MARKETS.find(m => m.id === selectedMarketId);
  const markets = availableMarketIds ? MARKETS.filter(m => availableMarketIds.includes(m.id)) : MARKETS;

  // Spinning refresh icon (animate-spin)
  const spin = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!isRefreshing) return;
    spin.setValue(0);
    const loop = Animated.loop(Animated.timing(spin, { toValue: 1, duration: 800, easing: Easing.linear, useNativeDriver: true }));
    loop.start();
    return () => loop.stop();
  }, [isRefreshing]);
  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  return (
    <View style={[styles.header, { paddingTop: insets.top }]}>

      {/* Top Banner: Status + Refresh */}
      <View style={styles.banner}>
        <View style={styles.row}>
          <View style={styles.liveDot} />
          <Txt size={11} weight="semibold" color={colors.emerald[200]}>
            {t('live_status', language)}: <Txt size={11} weight="bold" color={colors.white}>{lastUpdatedTime}</Txt>
          </Txt>
          <View style={styles.mongoBadge}>
            <Database size={11} color={colors.emerald[400]} />
            <Txt size={9} weight="extrabold" color={colors.amber[300]} sans>MongoDB Time-Series</Txt>
          </View>
        </View>

        <View style={styles.row}>
          {/* Accessibility Large Text Toggle */}
          <Pressable
            onPress={() => setIsAccessibilityMode(!isAccessibilityMode)}
            style={[styles.a11yButton, isAccessibilityMode && styles.a11yButtonOn]}
          >
            <Eye size={12} color={isAccessibilityMode ? colors.emerald[950] : colors.emerald[200]} />
            <Txt size={11} weight="bold" color={isAccessibilityMode ? colors.emerald[950] : colors.emerald[200]}>
              {isAccessibilityMode ? t('large_text_on', language) : t('normal_text', language)}
            </Txt>
          </Pressable>

          {/* Refresh button */}
          <Pressable onPress={onRefreshData} disabled={isRefreshing} style={styles.row}>
            <Animated.View style={{ transform: [{ rotate }] }}>
              <RefreshCw size={12} color={isRefreshing ? colors.amber[400] : colors.emerald[300]} />
            </Animated.View>
            <Txt size={11} color={colors.emerald[300]}>{t('refresh_now', language)}</Txt>
          </Pressable>
        </View>
      </View>

      {/* Brand Logo & Title */}
      <View style={styles.main}>
        <View style={[styles.row, { gap: 12, flexWrap: 'nowrap' }]}>
          <LinearGradient colors={[colors.amber[400], colors.amber[500]]} start={{ x: 0, y: 1 }} end={{ x: 1, y: 0 }} style={styles.logo}>
            <Txt size={22} sans>🥗</Txt>
          </LinearGradient>
          <View style={{ flex: 1 }}>
            <View style={styles.row}>
              <Txt size={20} weight="black" color={colors.white}>{t('app_title', language)}</Txt>
              <View style={styles.hourlyBadge}>
                <Txt size={9} weight="extrabold" color={colors.amber[300]}>{t('hourly_badge', language)}</Txt>
              </View>
            </View>
            <Txt size={11} color={alpha(colors.emerald[300], 0.9)} numberOfLines={2}>{t('subtitle', language)}</Txt>
          </View>
        </View>
      </View>

      {/* Market switcher, language and utility buttons */}
      <View style={[styles.row, styles.toolbar]}>
        <Pressable onPress={() => setIsMarketPickerOpen(true)} style={styles.marketButton}>
          <Txt size={12} sans>📍</Txt>
          <Txt size={12} weight="bold" color={colors.white} numberOfLines={1} style={{ flexShrink: 1 }}>
            {selectedMarketId === 'all' ? t('all_markets', language) : localized(selectedMarket, 'name', language)}
          </Txt>
          <ChevronDown size={14} color={colors.emerald[400]} />
        </Pressable>

        {/* Language Toggle Pills */}
        <View style={styles.langPills}>
          {(['si', 'en', 'ta'] as Language[]).map(lang => (
            <Pressable key={lang} onPress={() => setLanguage(lang)} style={[styles.langPill, language === lang && styles.langPillOn]}>
              <Txt size={11} weight="bold" color={language === lang ? colors.emerald[950] : colors.emerald[300]}>
                {lang === 'si' ? 'සිං' : lang === 'en' ? 'EN' : 'த'}
              </Txt>
            </Pressable>
          ))}
        </View>

        {/* Crowdsourced reports and price alerts are not live yet (plan Phase 4) */}
        <View style={[styles.iconButton, styles.disabledReport]} accessibilityLabel={`${t('nav_report', language)} (${t('coming_soon', language)})`}>
          <Sparkles size={15} color={alpha(colors.emerald[950], 0.7)} />
        </View>
        <View style={[styles.iconButton, styles.disabledBell]} accessibilityLabel={`${t('alerts_title', language)} (${t('coming_soon', language)})`}>
          <Bell size={15} color={alpha(colors.emerald[200], 0.5)} />
        </View>

        {/* Account: opens sign in, or the signed-in account */}
        <Pressable
          onPress={() => setIsAuthOpen(true)}
          style={[styles.iconButton, user && styles.accountOn]}
          accessibilityLabel={user ? t('auth_account', language) : t('auth_sign_in', language)}
        >
          {user ? (
            <Txt size={13} weight="black" color={colors.amber[300]} sans style={styles.initial}>{user.name.charAt(0).toUpperCase()}</Txt>
          ) : (
            <User size={16} color={colors.amber[400]} />
          )}
        </Pressable>

        {/* Shopping List Button */}
        <Pressable onPress={onOpenShoppingList} style={styles.iconButton} accessibilityLabel={t('shopping_title', language)}>
          <ShoppingBag size={16} color={colors.amber[400]} />
          {shoppingListCount > 0 && (
            <View style={styles.countBadge}>
              <Txt size={10} weight="black" color={colors.emerald[950]} sans style={{ lineHeight: 14 }}>{shoppingListCount}</Txt>
            </View>
          )}
        </Pressable>
      </View>

      {/* Prices | Weather | Crop guides switch */}
      <View style={styles.viewSwitch} accessibilityRole="tablist">
        {([
          { id: 'prices', Icon: Tag, label: t('nav_prices', language) },
          { id: 'weather', Icon: CloudRain, label: t('nav_weather', language) },
          { id: 'guides', Icon: Sprout, label: t('nav_guides', language) }
        ] as const).map(({ id, Icon, label }) => {
          const on = view === id;
          return (
            <Pressable
              key={id}
              accessibilityRole="tab"
              accessibilityState={{ selected: on }}
              onPress={() => setView(id)}
              style={[styles.viewTab, on && styles.viewTabOn]}
            >
              <Icon size={16} color={on ? colors.emerald[950] : colors.emerald[200]} />
              <Txt size={14} weight="black" color={on ? colors.emerald[950] : colors.emerald[200]} numberOfLines={1} adjustsFontSizeToFit>{label}</Txt>
            </Pressable>
          );
        })}
      </View>

      <AuthSheet visible={isAuthOpen} onClose={() => setIsAuthOpen(false)} language={language} />

      <SelectSheet
        visible={isMarketPickerOpen}
        title={t('selected_market', language)}
        selected={selectedMarketId}
        options={[
          { value: 'all', label: t('all_markets', language) },
          ...markets.map(m => ({ value: m.id, label: localized(m, 'name', language), badge: m.isMajorHub ? t('major_hub', language) : undefined }))
        ]}
        onSelect={setSelectedMarketId}
        onClose={() => setIsMarketPickerOpen(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  header: { backgroundColor: colors.emerald[950], borderBottomWidth: 1, borderBottomColor: alpha(colors.emerald[800], 0.8), ...shadow.xl },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  banner: {
    backgroundColor: alpha(colors.emerald[900], 0.9),
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: colors.emerald[800],
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 6,
  },
  liveDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.emerald[500], borderWidth: 2, borderColor: alpha(colors.emerald[400], 0.5) },
  mongoBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: alpha(colors.emerald[800], 0.9), paddingHorizontal: 8, paddingVertical: 2,
    borderRadius: 999, borderWidth: 1, borderColor: alpha(colors.emerald[600], 0.8),
  },
  a11yButton: {
    flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6,
    borderWidth: 1, backgroundColor: alpha(colors.emerald[800], 0.7), borderColor: colors.emerald[700],
  },
  a11yButtonOn: { backgroundColor: colors.amber[400], borderColor: colors.amber[300] },
  main: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 },
  logo: { width: 44, height: 44, borderRadius: 16, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: alpha(colors.amber[300], 0.4) },
  hourlyBadge: {
    backgroundColor: alpha(colors.amber[400], 0.2), paddingHorizontal: 8, paddingVertical: 1,
    borderRadius: 999, borderWidth: 1, borderColor: alpha(colors.amber[400], 0.4),
  },
  toolbar: { paddingHorizontal: 16, paddingBottom: 12, flexWrap: 'nowrap', gap: 8 },
  marketButton: {
    flex: 1, flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: alpha(colors.emerald[900], 0.9), paddingHorizontal: 12, paddingVertical: 8,
    borderRadius: 12, borderWidth: 1, borderColor: alpha(colors.emerald[700], 0.8),
  },
  langPills: {
    flexDirection: 'row', backgroundColor: alpha(colors.emerald[900], 0.8), padding: 3,
    borderRadius: 12, borderWidth: 1, borderColor: alpha(colors.emerald[700], 0.8),
  },
  langPill: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  langPillOn: { backgroundColor: colors.amber[400] },
  iconButton: {
    padding: 8, borderRadius: 12, borderWidth: 1,
    backgroundColor: alpha(colors.emerald[900], 0.9), borderColor: alpha(colors.emerald[700], 0.8),
  },
  disabledReport: { backgroundColor: alpha(colors.amber[400], 0.4), borderColor: 'transparent' },
  disabledBell: { backgroundColor: alpha(colors.emerald[900], 0.5), borderColor: alpha(colors.emerald[700], 0.5) },
  viewSwitch: {
    flexDirection: 'row', gap: 4, marginHorizontal: 16, marginBottom: 12, padding: 4,
    backgroundColor: alpha(colors.emerald[900], 0.8), borderRadius: 16, borderWidth: 1, borderColor: alpha(colors.emerald[700], 0.8),
  },
  viewTab: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 8, borderRadius: 12 },
  viewTabOn: { backgroundColor: colors.amber[400], ...shadow.md },
  accountOn: { borderColor: alpha(colors.amber[400], 0.7) },
  initial: { width: 16, height: 16, lineHeight: 16, textAlign: 'center' },
  countBadge: {
    position: 'absolute', top: -4, right: -4, minWidth: 16, height: 16, borderRadius: 8,
    backgroundColor: colors.amber[400], alignItems: 'center', justifyContent: 'center',
  },
});
