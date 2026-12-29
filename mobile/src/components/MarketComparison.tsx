import React, { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowRightLeft, Building2, ChevronDown, Sparkles } from 'lucide-react-native';
import {
  comparisonDates, currency, DayPrice, daysSince, defaultComparisonDate, formatDate, formatPrice, Language, localized,
  marketName, PriceRecord, priceOnDate, pricedMarketCount, t, Vegetable
} from '../shared';
import { imageSource } from '../data';
import { alpha, colors, shadow } from '../theme';
import { SelectSheet } from './SelectSheet';
import { Txt } from './Txt';

interface MarketComparisonProps {
  vegetables: Vegetable[];
  initialVegetable?: Vegetable;
  language: Language;
}

export const MarketComparison: React.FC<MarketComparisonProps> = ({
  vegetables,
  initialVegetable,
  language
}) => {
  const [selectedVegId, setSelectedVegId] = useState<string>(
    initialVegetable ? initialVegetable.id : vegetables[0]?.id || 'carrot'
  );
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  // Day the user picked; null means the default (the day most markets have prices for)
  const [pickedDate, setPickedDate] = useState<string | null>(null);

  // Follow the "compare" button on a price card
  useEffect(() => {
    if (initialVegetable) {
      setSelectedVegId(initialVegetable.id);
      setPickedDate(null);
    }
  }, [initialVegetable]);

  const selectedVeg = vegetables.find(v => v.id === selectedVegId) || vegetables[0];

  if (!selectedVeg) return null;
  const vegLabel = (v: Vegetable) => (language === 'en' ? v.name_en : `${localized(v, 'name', language)} (${v.name_en})`);

  // Markets publish on different days, so every market is compared on the same day
  const dates = comparisonDates(selectedVeg);
  const selectedDate = pickedDate && dates.includes(pickedDate) ? pickedDate : defaultComparisonDate(selectedVeg);
  // Data from before per-day history existed: fall back to each market's latest price
  const dayPrice = (record: PriceRecord): DayPrice | undefined => selectedDate
    ? priceOnDate(record, selectedDate)
    : { avg: record.price_avg, retail: record.price_retail_avg, min: record.price_min, max: record.price_max };
  const dayLabel = (date: string) =>
    daysSince(date) === 0 ? t('today', language) : daysSince(date) === 1 ? t('yesterday', language) : formatDate(date, language);

  const sortedPrices = selectedVeg.prices
    .flatMap(record => {
      const day = dayPrice(record);
      return day ? [{ record, day }] : [];
    })
    .sort((a, b) => a.day.avg - b.day.avg);
  const cheapest = sortedPrices[0];
  const expensive = sortedPrices[sortedPrices.length - 1];
  const priceDifference = cheapest && expensive ? Math.round(expensive.day.avg - cheapest.day.avg) : 0;

  return (
    <LinearGradient colors={[colors.slate[900], colors.emerald[950]]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.panel}>

      {/* Header Bar */}
      <View style={styles.headerRow}>
        <View style={styles.headerIcon}>
          <ArrowRightLeft size={22} color={colors.amber[400]} />
        </View>
        <View style={{ flex: 1 }}>
          <View style={[styles.row, { flexWrap: 'wrap' }]}>
            <Txt size={17} weight="extrabold" color={colors.white}>{t('compare_title', language)}</Txt>
            <View style={styles.liveBadge}>
              <Txt size={10} weight="bold" color={colors.emerald[300]}>{t('live_data', language)}</Txt>
            </View>
          </View>
          <Txt size={12} color={alpha(colors.emerald[200], 0.8)}>
            {t('compare_subtitle', language)}
          </Txt>
        </View>
      </View>

      {/* Vegetable Switcher */}
      <View style={styles.switcher}>
        <Txt size={12} weight="bold" color={colors.emerald[300]}>{t('select_vegetable', language)}</Txt>
        <Pressable onPress={() => setIsPickerOpen(true)} style={styles.select}>
          <Txt size={12} weight="bold" color={colors.white} numberOfLines={1} style={{ flex: 1 }}>
            {vegLabel(selectedVeg)}
          </Txt>
          <ChevronDown size={14} color={colors.emerald[400]} />
        </Pressable>
      </View>

      {/* Day picker: every market below is shown for this one day */}
      {dates.length > 0 && (
        <View style={{ marginBottom: 16 }}>
          <Txt size={12} weight="bold" color={colors.emerald[300]} style={{ marginBottom: 8 }}>{t('compare_day', language)}</Txt>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {dates.map(date => {
              const active = date === selectedDate;
              return (
                <Pressable key={date} onPress={() => setPickedDate(date)} style={[styles.dayChip, active && styles.dayChipActive]}>
                  <Txt size={12} weight="bold" color={active ? colors.emerald[950] : colors.emerald[200]}>{dayLabel(date)}</Txt>
                  <Txt size={10} color={active ? colors.emerald[950] : colors.emerald[300]}>
                    {pricedMarketCount(selectedVeg, date) === 1 ? t('one_market', language) : t('markets_count', language).replace('{n}', String(pricedMarketCount(selectedVeg, date)))}
                  </Txt>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      )}

      {/* Selected Vegetable Overview Banner */}
      <View style={styles.overview}>
        <View style={[styles.row, { gap: 16 }]}>
          <Image source={imageSource(selectedVeg.image)} style={styles.image} />
          <View style={{ flex: 1 }}>
            <Txt size={17} weight="bold" color={colors.white}>
              {localized(selectedVeg, 'name', language)} {language !== 'en' && <Txt size={12} color={colors.emerald[300]}>({selectedVeg.name_en})</Txt>}
            </Txt>
            <Txt size={12} color={alpha(colors.emerald[200], 0.9)}>{localized(selectedVeg, 'description', language)}</Txt>
          </View>
        </View>

        {/* Highlight Insights */}
        {cheapest && sortedPrices.length > 1 && (
          <View style={styles.insight}>
            <View style={{ flex: 1 }}>
              <Txt size={10} color={colors.amber[300]}>{t('cheapest_market', language)}</Txt>
              <Txt size={13} weight="extrabold" color={colors.white}>
                {marketName(cheapest.record.market_id, language, cheapest.record)} ({formatPrice(cheapest.day.avg, language)})
              </Txt>
            </View>
            <View style={styles.saving}>
              <Txt size={12} weight="bold" color={colors.emerald[950]}>{t('saving_amount', language).replace('{amount}', `${currency(language)} ${priceDifference}`)}</Txt>
            </View>
          </View>
        )}
      </View>

      {/* Markets Side-by-Side */}
      <View style={{ gap: 20 }}>
        {selectedVeg.prices.map(record => {
          const day = dayPrice(record);
          const isCheapest = sortedPrices.length > 1 && record.market_id === cheapest?.record.market_id;
          const isExpensive = sortedPrices.length > 1 && record.market_id === expensive?.record.market_id;

          if (!day) {
            return (
              <View key={record.market_id} style={[styles.marketCard, styles.missingCard]}>
                <View style={[styles.row, { marginBottom: 8 }]}>
                  <Building2 size={16} color={colors.slate[500]} />
                  <Txt size={14} weight="bold" color={colors.slate[300]}>{marketName(record.market_id, language, record)}</Txt>
                </View>
                <Txt size={12} color={colors.slate[400]}>{t('no_price_this_day', language)}</Txt>
              </View>
            );
          }

          return (
            <View
              key={record.market_id}
              style={[
                styles.marketCard,
                isCheapest ? styles.cheapestCard : isExpensive ? styles.expensiveCard : null
              ]}
            >
              {/* Badge Header */}
              {isCheapest && (
                <View style={styles.cheapestBadge}>
                  <Sparkles size={11} color={colors.emerald[950]} />
                  <Txt size={10} weight="extrabold" color={colors.emerald[950]}>{t('best_price', language)}</Txt>
                </View>
              )}

              <View style={[styles.row, { marginBottom: 10, marginTop: 4 }]}>
                <Building2 size={16} color={isCheapest ? colors.amber[400] : colors.emerald[400]} />
                <Txt size={14} weight="bold" color={colors.white}>{marketName(record.market_id, language, record)}</Txt>
              </View>

              <View style={{ gap: 8, marginBottom: 12 }}>
                <View style={styles.avgBox}>
                  <Txt size={12} color={colors.emerald[200]}>{t('wholesale_avg', language)}</Txt>
                  <Txt size={14} weight="extrabold" color={colors.white} sans>{formatPrice(day.avg, language)}</Txt>
                </View>
                {day.min !== undefined && day.max !== undefined && (
                  <View style={styles.spread}>
                    <Txt size={12} color={alpha(colors.emerald[200], 0.9)}>{t('wholesale_range', language)}</Txt>
                    <Txt size={12} weight="medium" color={alpha(colors.emerald[200], 0.9)} sans>{currency(language)} {day.min} - {day.max}</Txt>
                  </View>
                )}
                <View style={styles.spread}>
                  <Txt size={12} color={alpha(colors.emerald[200], 0.9)}>{t('retail_est', language)}</Txt>
                  <Txt size={12} weight="semibold" color={colors.white} sans>{formatPrice(day.retail, language)}</Txt>
                </View>
              </View>

              <View style={[styles.spread, styles.cardFooter]}>
                <Txt size={10} color={colors.emerald[400]}>{t('source_label', language)}: {record.source_name}</Txt>
                <Txt size={10} color={colors.emerald[400]} sans>{selectedDate ? formatDate(selectedDate, language) : record.reported_at}</Txt>
              </View>
            </View>
          );
        })}
      </View>

      <SelectSheet
        visible={isPickerOpen}
        title={t('select_vegetable', language)}
        selected={selectedVeg.id}
        options={vegetables.map(v => ({ value: v.id, label: vegLabel(v) }))}
        onSelect={id => { setSelectedVegId(id); setPickedDate(null); }}
        onClose={() => setIsPickerOpen(false)}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  panel: {
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: alpha(colors.emerald[700], 0.6),
    marginBottom: 32,
    ...shadow.xl,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dayChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.emerald[700],
    backgroundColor: alpha(colors.emerald[900], 0.7),
  },
  dayChipActive: { backgroundColor: colors.amber[400], borderColor: colors.amber[300] },
  missingCard: { opacity: 0.6, borderStyle: 'dashed', borderColor: colors.slate[700], backgroundColor: alpha(colors.slate[900], 0.5) },
  spread: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingHorizontal: 4 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  headerIcon: {
    padding: 12,
    backgroundColor: alpha(colors.emerald[800], 0.8),
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.emerald[600],
  },
  liveBadge: {
    backgroundColor: alpha(colors.emerald[500], 0.2),
    paddingHorizontal: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: alpha(colors.emerald[500], 0.4),
  },
  switcher: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: alpha(colors.emerald[900], 0.9),
    padding: 8,
    paddingLeft: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.emerald[700],
    marginBottom: 16,
    borderBottomWidth: 1,
  },
  select: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.emerald[950],
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: colors.emerald[600],
  },
  overview: {
    backgroundColor: alpha(colors.emerald[900], 0.6),
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: alpha(colors.emerald[700], 0.6),
    marginBottom: 24,
    gap: 12,
  },
  image: { width: 64, height: 64, borderRadius: 16, borderWidth: 2, borderColor: colors.emerald[500] },
  insight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: alpha(colors.emerald[950], 0.9),
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: alpha(colors.amber[500], 0.4),
  },
  saving: { backgroundColor: colors.amber[500], paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  marketCard: {
    borderRadius: 16,
    padding: 16,
    backgroundColor: alpha(colors.emerald[950], 0.7),
    borderWidth: 1,
    borderColor: alpha(colors.emerald[800], 0.8),
  },
  cheapestCard: { backgroundColor: colors.emerald[900], borderWidth: 2, borderColor: colors.amber[400] },
  expensiveCard: { backgroundColor: alpha(colors.slate[900], 0.9), borderColor: colors.slate[700] },
  cheapestBadge: {
    position: 'absolute',
    top: -12,
    left: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.amber[400],
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 999,
    ...shadow.md,
  },
  avgBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: alpha(colors.emerald[900], 0.6),
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.emerald[800],
  },
  cardFooter: { borderTopWidth: 1, borderTopColor: alpha(colors.emerald[800], 0.6), paddingTop: 8, paddingHorizontal: 0 },
});
