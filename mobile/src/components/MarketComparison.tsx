import React, { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowRightLeft, Building2, ChevronDown, Sparkles } from 'lucide-react-native';
import { formatPrice, Language, Vegetable } from '../shared';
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

  // Follow the "compare" button on a price card
  useEffect(() => {
    if (initialVegetable) setSelectedVegId(initialVegetable.id);
  }, [initialVegetable]);

  const selectedVeg = vegetables.find(v => v.id === selectedVegId) || vegetables[0];

  if (!selectedVeg) return null;

  // Find min price market and max price market
  const sortedPrices = [...selectedVeg.prices].sort((a, b) => a.price_avg - b.price_avg);
  const cheapestMarket = sortedPrices[0];
  const expensiveMarket = sortedPrices[sortedPrices.length - 1];
  const priceDifference = expensiveMarket && cheapestMarket ? expensiveMarket.price_avg - cheapestMarket.price_avg : 0;

  return (
    <LinearGradient colors={[colors.slate[900], colors.emerald[950]]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.panel}>

      {/* Header Bar */}
      <View style={styles.headerRow}>
        <View style={styles.headerIcon}>
          <ArrowRightLeft size={22} color={colors.amber[400]} />
        </View>
        <View style={{ flex: 1 }}>
          <View style={[styles.row, { flexWrap: 'wrap' }]}>
            <Txt size={17} weight="extrabold" color={colors.white}>වෙළඳපොල සංසන්දනය (Market Side-by-Side)</Txt>
            <View style={styles.liveBadge}>
              <Txt size={10} weight="bold" color={colors.emerald[300]}>සජීවී දත්ත</Txt>
            </View>
          </View>
          <Txt size={12} color={alpha(colors.emerald[200], 0.8)}>
            එකම එළවළු වර්ගය සදහා ප්‍රධාන ආර්ථික මධ්‍යස්ථානවල මිල පැත්තෙන් පැත්ත තබා සසඳන්න
          </Txt>
        </View>
      </View>

      {/* Vegetable Switcher */}
      <View style={styles.switcher}>
        <Txt size={12} weight="bold" color={colors.emerald[300]}>එළවළු තෝරන්න:</Txt>
        <Pressable onPress={() => setIsPickerOpen(true)} style={styles.select}>
          <Txt size={12} weight="bold" color={colors.white} numberOfLines={1} style={{ flex: 1 }}>
            {selectedVeg.name_si} ({selectedVeg.name_en})
          </Txt>
          <ChevronDown size={14} color={colors.emerald[400]} />
        </Pressable>
      </View>

      {/* Selected Vegetable Overview Banner */}
      <View style={styles.overview}>
        <View style={[styles.row, { gap: 16 }]}>
          <Image source={imageSource(selectedVeg.image)} style={styles.image} />
          <View style={{ flex: 1 }}>
            <Txt size={17} weight="bold" color={colors.white}>
              {selectedVeg.name_si} <Txt size={12} color={colors.emerald[300]}>({selectedVeg.name_en})</Txt>
            </Txt>
            <Txt size={12} color={alpha(colors.emerald[200], 0.9)}>{selectedVeg.description_si}</Txt>
          </View>
        </View>

        {/* Highlight Insights */}
        {cheapestMarket && (
          <View style={styles.insight}>
            <View style={{ flex: 1 }}>
              <Txt size={10} color={colors.amber[300]}>අඩුම මිල ඇති මධ්‍යස්ථානය:</Txt>
              <Txt size={13} weight="extrabold" color={colors.white}>
                {cheapestMarket.market_name_si} ({formatPrice(cheapestMarket.price_avg, language)})
              </Txt>
            </View>
            <View style={styles.saving}>
              <Txt size={12} weight="bold" color={colors.emerald[950]}>-රු. {priceDifference} වාසියක්!</Txt>
            </View>
          </View>
        )}
      </View>

      {/* Markets Side-by-Side */}
      <View style={{ gap: 20 }}>
        {selectedVeg.prices.map(record => {
          const isCheapest = record.market_id === cheapestMarket?.market_id;
          const isExpensive = record.market_id === expensiveMarket?.market_id;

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
                  <Txt size={10} weight="extrabold" color={colors.emerald[950]}>හොඳම මිල (Cheapest)</Txt>
                </View>
              )}

              <View style={[styles.row, { marginBottom: 10, marginTop: 4 }]}>
                <Building2 size={16} color={isCheapest ? colors.amber[400] : colors.emerald[400]} />
                <Txt size={14} weight="bold" color={colors.white}>{record.market_name_si}</Txt>
              </View>

              <View style={{ gap: 8, marginBottom: 12 }}>
                <View style={styles.avgBox}>
                  <Txt size={12} color={colors.emerald[200]}>සාමාන්‍ය තොග මිල:</Txt>
                  <Txt size={14} weight="extrabold" color={colors.white} sans>{formatPrice(record.price_avg, language)}</Txt>
                </View>
                <View style={styles.spread}>
                  <Txt size={12} color={alpha(colors.emerald[200], 0.9)}>තොග පරාසය:</Txt>
                  <Txt size={12} weight="medium" color={alpha(colors.emerald[200], 0.9)} sans>රු. {record.price_min} - {record.price_max}</Txt>
                </View>
                <View style={styles.spread}>
                  <Txt size={12} color={alpha(colors.emerald[200], 0.9)}>සපයා ඇති සල්ලර මිල:</Txt>
                  <Txt size={12} weight="semibold" color={colors.white} sans>{formatPrice(record.price_retail_avg, language)}</Txt>
                </View>
              </View>

              <View style={[styles.spread, styles.cardFooter]}>
                <Txt size={10} color={colors.emerald[400]}>මුලාශ්‍රය: {record.source_name}</Txt>
                <Txt size={10} color={colors.emerald[400]} sans>{record.reported_at}</Txt>
              </View>
            </View>
          );
        })}
      </View>

      <SelectSheet
        visible={isPickerOpen}
        title="එළවළු තෝරන්න:"
        selected={selectedVeg.id}
        options={vegetables.map(v => ({ value: v.id, label: `${v.name_si} (${v.name_en})` }))}
        onSelect={setSelectedVegId}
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
