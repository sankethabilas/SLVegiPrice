import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Sparkles, TrendingDown, TrendingUp } from 'lucide-react-native';
import { calculateChangePercentage, formatPrice, getDisplayPrice, Language, t, Vegetable } from '../shared';
import { alpha, colors } from '../theme';
import { Txt } from './Txt';

interface TopMoversProps {
  vegetables: Vegetable[];
  selectedMarketId: string;
  language: Language;
  onSelectVegetable: (veg: Vegetable) => void;
}

export const TopMoversTicker: React.FC<TopMoversProps> = ({
  vegetables,
  selectedMarketId,
  language,
  onSelectVegetable
}) => {
  // Extract movers (price changes compared to prev_day_avg)
  const itemsWithMovers = vegetables.map(veg => {
    const priceRecord = getDisplayPrice(veg, selectedMarketId, language);
    if (!priceRecord) return null;

    const change = calculateChangePercentage(priceRecord.price_avg, priceRecord.prev_day_avg);
    return { veg, priceRecord, change };
  }).filter((i): i is NonNullable<typeof i> => i !== null);

  // Sort top drops and top spikes
  const priceDrops = [...itemsWithMovers]
    .filter(i => i.change.percent < 0)
    .sort((a, b) => a.change.percent - b.change.percent)
    .slice(0, 4);

  const priceSpikes = [...itemsWithMovers]
    .filter(i => i.change.percent > 0)
    .sort((a, b) => b.change.percent - a.change.percent)
    .slice(0, 4);

  const renderMover = ({ veg, priceRecord, change }: typeof itemsWithMovers[number], isDrop: boolean) => {
    const accent = isDrop ? colors.emerald : colors.amber;
    const Icon = isDrop ? TrendingDown : TrendingUp;
    return (
      <Pressable
        key={`${isDrop ? 'drop' : 'spike'}-${veg.id}`}
        onPress={() => onSelectVegetable(veg)}
        style={[styles.mover, { borderColor: alpha(accent[500], 0.5) }]}
      >
        <View style={[styles.moverIcon, { backgroundColor: alpha(accent[500], 0.2) }]}>
          <Icon size={14} color={accent[400]} />
        </View>
        <View>
          <View style={styles.row}>
            <Txt size={12} weight="bold" color={colors.white}>
              {language === 'en' ? veg.name_en : veg.name_si}
            </Txt>
            <View style={[styles.changeBadge, { backgroundColor: alpha(accent[500], 0.3) }]}>
              <Txt size={10} weight="extrabold" color={accent[300]} sans>{change.formatted}</Txt>
            </View>
          </View>
          <Txt size={11} weight="medium" color={alpha(colors.emerald[200], 0.9)}>
            {formatPrice(priceRecord.price_avg, language)} / kg
          </Txt>
        </View>
      </Pressable>
    );
  };

  return (
    <LinearGradient
      colors={[colors.emerald[900], colors.emerald[800], colors.emerald[900]]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.container}
    >
      {/* Title Tag */}
      <View style={styles.titleTag}>
        <Sparkles size={15} color={colors.amber[400]} />
        <Txt size={12} weight="bold" color={colors.emerald[100]}>{t('top_movers_title', language)}</Txt>
      </View>

      {/* Dynamic Movers Badge Strip */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.strip}>
        {priceDrops.map(item => renderMover(item, true))}
        <View style={styles.divider} />
        {priceSpikes.map(item => renderMover(item, false))}
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: alpha(colors.emerald[700], 0.6),
  },
  titleTag: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: alpha(colors.emerald[950], 0.8),
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: alpha(colors.emerald[600], 0.5),
  },
  strip: { alignItems: 'center', gap: 12, paddingVertical: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  mover: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: alpha(colors.emerald[950], 0.7),
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  moverIcon: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  changeBadge: { paddingHorizontal: 6, borderRadius: 4 },
  divider: { width: 1, height: 24, backgroundColor: alpha(colors.emerald[700], 0.6) },
});
