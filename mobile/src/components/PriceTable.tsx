import React, { useState } from 'react';
import { Image, Pressable, ScrollView, Share, StyleSheet, View } from 'react-native';
import { ArrowRightLeft, Check, Info, LineChart, Share2, ShieldCheck, ShoppingBag, Sparkles, TrendingDown, TrendingUp } from 'lucide-react-native';
import { formatPercentChange, formatPrice, getDisplayPrice, Language, t, Vegetable } from '../shared';
import { imageSource, SITE_URL } from '../data';
import { alpha, colors, shadow } from '../theme';
import { Txt } from './Txt';

interface PriceTableProps {
  vegetables: Vegetable[];
  selectedMarketId: string;
  language: Language;
  onAddToShoppingList: (veg: Vegetable) => void;
  onSelectTrend: (veg: Vegetable) => void;
  onSelectCompare: (veg: Vegetable) => void;
  shoppingListIds: string[];
}

// Source tooltips dictionary
const sourceTooltips: Record<string, string> = {
  'Dambulla DEC': 'දඹුල්ල විශේෂිත ආර්ථික මධ්‍යස්ථානයේ නිල දෛනික තොග මිල (Dambulla Dedicated Economic Centre)',
  'HARTI via GoviSaviya': 'හෙක්ටර් කොබ්බෑකඩුව කෘෂිකාර්මික පර්යේෂණ හා පුහුණු කිරීමේ ආයතනයේ (HARTI) දෛනික තොග මිල, GoviSaviya හරහා'
};

export const PriceTable: React.FC<PriceTableProps> = ({
  vegetables,
  selectedMarketId,
  language,
  onAddToShoppingList,
  onSelectTrend,
  onSelectCompare,
  shoppingListIds
}) => {
  const [viewMode, setViewMode] = useState<'table' | 'card'>('card');
  const [openTooltipId, setOpenTooltipId] = useState<string | null>(null);

  // Helper for current month (1-12)
  const currentMonth = new Date().getMonth() + 1;

  // Opens the phone's share sheet (WhatsApp etc.) with the same text the web app copies
  const handleShareWhatsApp = (veg: Vegetable, priceAvg: number, priceMin: number, priceMax: number) => {
    const marketName = veg.prices.find(p => p.market_id === selectedMarketId)?.market_name_si ?? t('all_markets', 'si');
    const text = `🥗 *අද එළවළු මිල - ${veg.name_si} (${veg.name_en})*\n📍 වෙළඳපොල: ${marketName}\n💰 සාමාන්‍ය තොග මිල: රු. ${priceAvg} / kg (පරාසය: රු. ${priceMin} - ${priceMax})${SITE_URL ? `\n👉 වැඩිදුර බලන්න: ${SITE_URL}` : ''}`;
    Share.share({ message: text });
  };

  const rows = vegetables
    .map(veg => ({ veg, priceRecord: getDisplayPrice(veg, selectedMarketId, language) }))
    .filter((r): r is { veg: Vegetable; priceRecord: NonNullable<typeof r.priceRecord> } => !!r.priceRecord);

  return (
    <View style={styles.panel}>

      {/* Table Header Bar */}
      <View style={styles.panelHeader}>
        <View>
          <Txt size={20} weight="black">{t('table_title', language)}</Txt>
          <Txt size={12} color={colors.slate[500]}>{t('table_subtitle', language)}</Txt>
        </View>

        {/* Table / Card View Toggle Switch */}
        <View style={styles.toggle}>
          {(['card', 'table'] as const).map(mode => (
            <Pressable key={mode} onPress={() => setViewMode(mode)} style={[styles.toggleButton, viewMode === mode && styles.toggleButtonOn]}>
              <Txt size={12} weight="bold" color={viewMode === mode ? colors.white : colors.slate[600]}>
                {mode === 'card' ? '📱 කාඩ්පත් (Cards)' : '💻 වගුව (Table)'}
              </Txt>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Mode 1: Stacked Card View */}
      {viewMode === 'card' ? (
        <View style={{ gap: 16 }}>
          {rows.map(({ veg, priceRecord }) => {
            const change = ((priceRecord.price_avg - priceRecord.prev_day_avg) / priceRecord.prev_day_avg) * 100;
            const isUp = change > 0;
            const isInCart = shoppingListIds.includes(veg.id);
            const isInSeason = veg.in_season_months ? veg.in_season_months.includes(currentMonth) : true;
            const confidenceCount = veg.prices.length;

            return (
              <View key={veg.id} style={styles.card}>
                {/* Seasonal Badge */}
                {isInSeason && (
                  <View style={styles.seasonBadge}>
                    <Sparkles size={11} color={colors.emerald[800]} />
                    <Txt size={10} weight="bold" color={colors.emerald[800]}>සීසන් කාලය (In-Season)</Txt>
                  </View>
                )}

                {/* Top Produce Info */}
                <View style={[styles.row, { gap: 12, marginBottom: 12 }]}>
                  <Image source={imageSource(veg.image)} style={styles.cardImage} />
                  <View style={{ flex: 1 }}>
                    <Txt size={16} weight="extrabold">{veg.name_si}</Txt>
                    <Txt size={12} color={colors.slate[500]} sans>{veg.name_en}</Txt>
                    {/* Confidence Indicator */}
                    <View style={[styles.row, { gap: 4, marginTop: 2 }]}>
                      <ShieldCheck size={12} color={colors.emerald[600]} />
                      <Txt size={10} color={colors.slate[500]}>
                        {confidenceCount > 1 ? `${confidenceCount} වෙළඳපොලවල් තහවුරුයි` : '1 වෙළඳපොලක්'}
                      </Txt>
                    </View>
                  </View>
                </View>

                {/* Price Cards Banner */}
                <View style={styles.priceBox}>
                  <View style={styles.spread}>
                    <Txt size={12} color={colors.slate[500]}>සාමාන්‍ය තොග මිල:</Txt>
                    <Txt size={20} weight="black" color={colors.emerald[700]} sans>{formatPrice(priceRecord.price_avg, language)}</Txt>
                  </View>
                  <View style={[styles.spread, styles.priceDivider]}>
                    <Txt size={12} color={colors.slate[500]}>පරාසය (Min-Max):</Txt>
                    <Txt size={12} weight="bold" color={colors.slate[700]} sans>රු. {priceRecord.price_min} - {priceRecord.price_max}</Txt>
                  </View>
                  <View style={styles.spread}>
                    <Txt size={12} color={colors.slate[500]}>ඇස්තමේන්තුගත සල්ලර මිල (Est.):</Txt>
                    <Txt size={12} weight="bold" color={colors.slate[800]} sans>{formatPrice(priceRecord.price_retail_avg, language)}</Txt>
                  </View>
                </View>

                {/* Change & Source Row */}
                <View style={[styles.spread, { marginBottom: 12, paddingHorizontal: 4 }]}>
                  <View style={[styles.changeBadge, { backgroundColor: isUp ? colors.amber[100] : colors.emerald[100] }]}>
                    {isUp ? <TrendingUp size={14} color={colors.amber[800]} /> : <TrendingDown size={14} color={colors.emerald[800]} />}
                    <Txt size={12} weight="extrabold" color={isUp ? colors.amber[800] : colors.emerald[800]} sans>{formatPercentChange(change)}</Txt>
                  </View>

                  {/* Source Tooltip (tap to show) */}
                  <Pressable onPress={() => setOpenTooltipId(openTooltipId === veg.id ? null : veg.id)} style={styles.sourceBadge}>
                    <Txt size={11} weight="bold" color={colors.slate[700]} sans numberOfLines={1} style={{ flexShrink: 1 }}>{priceRecord.source_name}</Txt>
                    <Info size={12} color={colors.slate[400]} />
                  </Pressable>
                </View>
                {openTooltipId === veg.id && (
                  <View style={styles.tooltip}>
                    <Txt size={10} color={colors.white}>{sourceTooltips[priceRecord.source_name] || priceRecord.source_name}</Txt>
                  </View>
                )}

                {/* Actions Footer Bar */}
                <View style={[styles.spread, styles.actions]}>
                  <View style={[styles.row, { gap: 6 }]}>
                    {/* Add to shopping list */}
                    <Pressable
                      onPress={() => onAddToShoppingList(veg)}
                      style={[styles.actionButton, { backgroundColor: isInCart ? colors.amber[500] : colors.emerald[600] }]}
                      accessibilityLabel={isInCart ? 'ලැයිස්තුවේ ඇත' : 'සාප්පු ලැයිස්තුවට එක් කරන්න'}
                    >
                      <ShoppingBag size={16} color={isInCart ? colors.emerald[950] : colors.white} />
                      {isInCart && <Check size={12} color={colors.emerald[950]} />}
                    </Pressable>

                    {/* Price trend button */}
                    <Pressable onPress={() => onSelectTrend(veg)} style={[styles.actionButton, styles.greyButton]} accessibilityLabel="ප්‍රස්ථාරය බලන්න">
                      <LineChart size={16} color={colors.emerald[600]} />
                    </Pressable>

                    {/* Compare button */}
                    <Pressable onPress={() => onSelectCompare(veg)} style={[styles.actionButton, styles.greyButton]} accessibilityLabel="වෙළඳපොල සංසන්දනය">
                      <ArrowRightLeft size={16} color={colors.emerald[600]} />
                    </Pressable>
                  </View>

                  {/* Share on WhatsApp */}
                  <Pressable
                    onPress={() => handleShareWhatsApp(veg, priceRecord.price_avg, priceRecord.price_min, priceRecord.price_max)}
                    style={[styles.actionButton, { backgroundColor: colors.emerald[100] }]}
                    accessibilityLabel="WhatsApp හරහා බෙදාගන්න"
                  >
                    <Share2 size={14} color={colors.emerald[800]} />
                    <Txt size={12} weight="bold" color={colors.emerald[800]}>බෙදාගන්න</Txt>
                  </Pressable>
                </View>
              </View>
            );
          })}
        </View>
      ) : (
        /* Mode 2: Table View (scrolls sideways on a phone) */
        <ScrollView horizontal showsHorizontalScrollIndicator>
          <View>
            <View style={[styles.tr, styles.thead]}>
              {['එළවළු (Produce)', 'වෙළඳපොල', 'තොග පරාසය (Min-Max)', 'සාමාන්‍ය තොග මිල', 'ඇස්තමේන්තුගත සල්ලර මිල', '24h වෙනස', 'මූලාශ්‍රය', 'ක්‍රියාකාරකම්'].map((h, i) => (
                <View key={h} style={[styles.td, { width: COLUMN_WIDTHS[i] }]}>
                  <Txt size={11} weight="bold" color={colors.slate[500]}>{h}</Txt>
                </View>
              ))}
            </View>
            {rows.map(({ veg, priceRecord }) => {
              const change = ((priceRecord.price_avg - priceRecord.prev_day_avg) / priceRecord.prev_day_avg) * 100;
              const isUp = change > 0;
              const isInCart = shoppingListIds.includes(veg.id);
              return (
                <View key={veg.id} style={styles.tr}>
                  <View style={[styles.td, styles.row, { width: COLUMN_WIDTHS[0], gap: 10 }]}>
                    <Image source={imageSource(veg.image)} style={styles.tableImage} />
                    <View style={{ flex: 1 }}>
                      <Txt size={13} weight="bold">{veg.name_si}</Txt>
                      <Txt size={11} color={colors.slate[400]} sans>{veg.name_en}</Txt>
                    </View>
                  </View>
                  <View style={[styles.td, { width: COLUMN_WIDTHS[1] }]}>
                    <Txt size={12} weight="semibold" color={colors.slate[700]}>{priceRecord.market_name_si}</Txt>
                  </View>
                  <View style={[styles.td, { width: COLUMN_WIDTHS[2] }]}>
                    <Txt size={12} color={colors.slate[600]} sans>රු. {priceRecord.price_min} - {priceRecord.price_max}</Txt>
                  </View>
                  <View style={[styles.td, { width: COLUMN_WIDTHS[3] }]}>
                    <Txt size={13} weight="black" color={colors.emerald[700]} sans>{formatPrice(priceRecord.price_avg, language)}</Txt>
                  </View>
                  <View style={[styles.td, { width: COLUMN_WIDTHS[4] }]}>
                    <Txt size={12} weight="semibold" color={colors.slate[800]} sans>{formatPrice(priceRecord.price_retail_avg, language)}</Txt>
                  </View>
                  <View style={[styles.td, { width: COLUMN_WIDTHS[5] }]}>
                    <View style={[styles.changeBadge, { alignSelf: 'flex-start', backgroundColor: isUp ? colors.amber[100] : colors.emerald[100] }]}>
                      <Txt size={12} weight="bold" color={isUp ? colors.amber[800] : colors.emerald[800]} sans>{formatPercentChange(change)}</Txt>
                    </View>
                  </View>
                  <View style={[styles.td, { width: COLUMN_WIDTHS[6] }]}>
                    <Txt size={12} color={colors.slate[500]} sans>{priceRecord.source_name}</Txt>
                  </View>
                  <View style={[styles.td, styles.row, { width: COLUMN_WIDTHS[7], gap: 6 }]}>
                    <Pressable onPress={() => onAddToShoppingList(veg)} style={[styles.smallButton, { backgroundColor: isInCart ? colors.amber[500] : colors.emerald[600] }]}>
                      <ShoppingBag size={14} color={isInCart ? colors.emerald[950] : colors.white} />
                    </Pressable>
                    <Pressable onPress={() => onSelectTrend(veg)} style={[styles.smallButton, { backgroundColor: colors.slate[100] }]}>
                      <LineChart size={14} color={colors.slate[700]} />
                    </Pressable>
                    <Pressable onPress={() => onSelectCompare(veg)} style={[styles.smallButton, { backgroundColor: colors.slate[100] }]}>
                      <ArrowRightLeft size={14} color={colors.slate[700]} />
                    </Pressable>
                  </View>
                </View>
              );
            })}
          </View>
        </ScrollView>
      )}

    </View>
  );
};

const COLUMN_WIDTHS = [170, 150, 140, 120, 130, 90, 140, 130];

const styles = StyleSheet.create({
  panel: {
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.slate[200],
    marginBottom: 32,
    ...shadow.xl,
  },
  panelHeader: { gap: 12, borderBottomWidth: 1, borderBottomColor: colors.slate[100], paddingBottom: 16, marginBottom: 16 },
  toggle: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    gap: 4,
    backgroundColor: colors.slate[100],
    padding: 5,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.slate[200],
  },
  toggleButton: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  toggleButtonOn: { backgroundColor: colors.emerald[600], ...shadow.md },
  row: { flexDirection: 'row', alignItems: 'center' },
  spread: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  card: {
    backgroundColor: colors.slate[50],
    borderWidth: 1,
    borderColor: alpha(colors.slate[200], 0.8),
    borderRadius: 16,
    padding: 16,
    overflow: 'hidden',
    ...shadow.sm,
  },
  // In the flow (not absolute like the web) so it can't cover long names on narrow phones
  seasonBadge: {
    alignSelf: 'flex-end',
    marginBottom: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.emerald[100],
    borderColor: colors.emerald[300],
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 1,
  },
  cardImage: { width: 56, height: 56, borderRadius: 16, borderWidth: 2, borderColor: alpha(colors.emerald[500], 0.4) },
  priceBox: {
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.slate[200],
    marginBottom: 12,
    gap: 6,
  },
  priceDivider: { borderTopWidth: 1, borderTopColor: colors.slate[100], paddingTop: 6 },
  changeBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  sourceBadge: {
    flexShrink: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.slate[200],
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  tooltip: { backgroundColor: colors.slate[900], padding: 8, borderRadius: 12, marginBottom: 12 },
  actions: { borderTopWidth: 1, borderTopColor: alpha(colors.slate[200], 0.8), paddingTop: 12 },
  actionButton: { flexDirection: 'row', alignItems: 'center', gap: 4, padding: 8, borderRadius: 12 },
  greyButton: { backgroundColor: colors.slate[200] },
  tr: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: colors.slate[100] },
  thead: { borderBottomColor: colors.slate[200] },
  td: { paddingHorizontal: 10, paddingVertical: 12, justifyContent: 'center' },
  tableImage: { width: 40, height: 40, borderRadius: 12, borderWidth: 1, borderColor: colors.slate[200] },
  smallButton: { padding: 6, borderRadius: 8 },
});
