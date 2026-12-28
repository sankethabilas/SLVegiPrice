import React, { useState } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, Line, LinearGradient, Path, Stop, Text as SvgText } from 'react-native-svg';
import { Calendar, X } from 'lucide-react-native';
import { currency, formatDate, formatPrice, Language, localized, t, Vegetable } from '../shared';
import { imageSource } from '../data';
import { alpha, colors, shadow, sinhalaFont } from '../theme';
import { Txt } from './Txt';

interface PriceTrendChartProps {
  vegetable: Vegetable | null;
  language: Language;
  onClose: () => void;
}

const CHART_HEIGHT = 240;
const PAD = { top: 16, right: 12, bottom: 28, left: 52 };

// Same content as the web app's inline trend section, shown as a full-screen sheet
export const PriceTrendChart: React.FC<PriceTrendChartProps> = ({ vegetable, language, onClose }) => {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={!!vegetable} animationType="slide" onRequestClose={onClose} presentationStyle="fullScreen">
      {vegetable && (
        <View style={[styles.screen, { paddingTop: insets.top }]}>
          <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 24 }}>
            <TrendContent vegetable={vegetable} language={language} onClose={onClose} />
          </ScrollView>
        </View>
      )}
    </Modal>
  );
};

const TrendContent: React.FC<{ vegetable: Vegetable; language: Language; onClose: () => void }> = ({ vegetable, language, onClose }) => {
  const [width, setWidth] = useState(0);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Calculate high, low, avg
  const prices = vegetable.history.map(h => h.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const avgPrice = Math.round(prices.reduce((a, b) => a + b, 0) / prices.length);
  const latestPrice = prices[prices.length - 1];

  // Y domain with a little headroom, like recharts' 'auto'
  const span = Math.max(maxPrice - minPrice, 1);
  const yMin = Math.max(0, Math.floor((minPrice - span * 0.15) / 10) * 10);
  const yMax = Math.ceil((maxPrice + span * 0.15) / 10) * 10;
  const plotW = Math.max(width - PAD.left - PAD.right, 1);
  const plotH = CHART_HEIGHT - PAD.top - PAD.bottom;
  const x = (i: number) => PAD.left + (prices.length > 1 ? (i / (prices.length - 1)) * plotW : plotW / 2);
  const y = (v: number) => PAD.top + (1 - (v - yMin) / (yMax - yMin || 1)) * plotH;

  const linePath = prices.map((p, i) => `${i ? 'L' : 'M'}${x(i)},${y(p)}`).join(' ');
  const areaPath = `${linePath} L${x(prices.length - 1)},${PAD.top + plotH} L${x(0)},${PAD.top + plotH} Z`;
  const yTicks = [0, 1, 2, 3, 4].map(i => yMin + ((yMax - yMin) * i) / 4);
  const labelEvery = Math.ceil(prices.length / 5);

  const handleTouch = (touchX: number) => {
    if (prices.length < 2) return setActiveIndex(0);
    const i = Math.round(((touchX - PAD.left) / plotW) * (prices.length - 1));
    setActiveIndex(Math.min(prices.length - 1, Math.max(0, i)));
  };

  const active = activeIndex !== null ? vegetable.history[activeIndex] : null;

  return (
    <View style={styles.panel}>

      {/* Top Header */}
      <View style={styles.headerRow}>
        <Image source={imageSource(vegetable.image)} style={styles.image} />
        <View style={{ flex: 1 }}>
          <Txt size={17} weight="extrabold">{localized(vegetable, 'name', language)} - {t('chart_title', language)}</Txt>
          <Txt size={12} color={colors.slate[500]}>{t('chart_subtitle', language)}</Txt>
        </View>
        <Pressable onPress={onClose} hitSlop={10}>
          <X size={22} color={colors.slate[400]} />
        </Pressable>
      </View>

      {/* Time range pill */}
      <View style={styles.rangePills}>
        <Calendar size={16} color={colors.emerald[600]} />
        {/* TODO: add a 30-day range once longer history is published (plan Phase 2) */}
        <View style={styles.rangePill}>
          <Txt size={12} weight="bold" color={colors.white}>
            {t('chart_last_days', language).replace('{n}', String(vegetable.history.length))}
          </Txt>
        </View>
      </View>

      {/* Stats Summary Cards */}
      <View style={styles.statsGrid}>
        {[
          { label: t('chart_today', language), value: formatPrice(latestPrice, language), highlight: true },
          { label: t('chart_low', language), value: `${currency(language)} ${minPrice}` },
          { label: t('chart_high', language), value: `${currency(language)} ${maxPrice}` },
          { label: t('chart_average', language), value: `${currency(language)} ${avgPrice}` },
        ].map(stat => (
          <View key={stat.label} style={styles.stat}>
            <Txt size={11} color={colors.slate[500]}>{stat.label}</Txt>
            <Txt size={16} weight={stat.highlight ? 'extrabold' : 'bold'} color={stat.highlight ? colors.emerald[700] : colors.slate[800]} sans>
              {stat.value}
            </Txt>
          </View>
        ))}
      </View>

      {/* Tooltip for the tapped point */}
      <View style={styles.tooltip}>
        {active ? (
          <>
            <Txt size={12} weight="bold" color={colors.emerald[400]}>{formatDate(active.date, language)}</Txt>
            <Txt size={12} color={colors.white}>{t('chart_avg_price', language)} <Txt size={12} weight="bold" color={colors.white}>{currency(language)} {active.price} / kg</Txt></Txt>
          </>
        ) : (
          <Txt size={11} color={colors.slate[300]}>{t('chart_tap', language)}</Txt>
        )}
      </View>

      {/* Chart Canvas */}
      <View
        style={{ height: CHART_HEIGHT }}
        onLayout={e => setWidth(e.nativeEvent.layout.width)}
        onStartShouldSetResponder={() => true}
        onMoveShouldSetResponder={() => true}
        onResponderGrant={e => handleTouch(e.nativeEvent.locationX)}
        onResponderMove={e => handleTouch(e.nativeEvent.locationX)}
      >
        {width > 0 && (
          <Svg width={width} height={CHART_HEIGHT}>
            <Defs>
              <LinearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0.05" stopColor={colors.chart} stopOpacity={0.4} />
                <Stop offset="0.95" stopColor={colors.chart} stopOpacity={0} />
              </LinearGradient>
            </Defs>

            {yTicks.map(v => (
              <React.Fragment key={v}>
                <Line x1={PAD.left} x2={width - PAD.right} y1={y(v)} y2={y(v)} stroke={colors.slate[200]} strokeDasharray="3 3" />
                <SvgText x={PAD.left - 6} y={y(v) + 4} fontSize={10} fill={colors.slate[500]} textAnchor="end" fontFamily={sinhalaFont.regular}>
                  {`${currency(language)}${Math.round(v)}`}
                </SvgText>
              </React.Fragment>
            ))}

            {vegetable.history.map((h, i) => (i % labelEvery === 0 || i === prices.length - 1) && (
              <SvgText key={h.date} x={x(i)} y={CHART_HEIGHT - 8} fontSize={10} fill={colors.slate[500]} textAnchor="middle" fontFamily={sinhalaFont.regular}>
                {formatDate(h.date, language)}
              </SvgText>
            ))}

            <Path d={areaPath} fill="url(#colorPrice)" />
            <Path d={linePath} stroke={colors.chart} strokeWidth={3} fill="none" strokeLinejoin="round" />

            {/* Average reference line */}
            <Line x1={PAD.left} x2={width - PAD.right} y1={y(avgPrice)} y2={y(avgPrice)} stroke={colors.amber[500]} strokeDasharray="3 3" />
            <SvgText x={width - PAD.right} y={y(avgPrice) - 5} fontSize={10} fill={colors.amber[500]} textAnchor="end" fontFamily={sinhalaFont.regular}>
              {`${t('chart_mean', language)} ${currency(language)}${avgPrice}`}
            </SvgText>

            {activeIndex !== null && (
              <>
                <Line x1={x(activeIndex)} x2={x(activeIndex)} y1={PAD.top} y2={PAD.top + plotH} stroke={colors.slate[300]} />
                <Circle cx={x(activeIndex)} cy={y(prices[activeIndex])} r={6} fill="#059669" stroke={colors.white} strokeWidth={2} />
              </>
            )}
          </Svg>
        )}
      </View>

      <View style={styles.footer}>
        <Txt size={11} color={colors.slate[500]} style={{ flex: 1 }}>
          * {t('chart_footnote', language)}
        </Txt>
        <Pressable onPress={onClose} style={styles.closeButton}>
          <Txt size={11} weight="bold" color={colors.slate[700]}>{t('close', language)}</Txt>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.slate[100] },
  panel: {
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.slate[200],
    ...shadow.xl,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: 1, borderBottomColor: colors.slate[100], paddingBottom: 16, marginBottom: 12 },
  image: { width: 56, height: 56, borderRadius: 16, borderWidth: 2, borderColor: colors.emerald[500] },
  rangePills: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.slate[100],
    padding: 5,
    paddingLeft: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.slate[200],
    marginBottom: 16,
  },
  rangePill: { backgroundColor: colors.emerald[600], paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  stat: {
    flexBasis: '47%',
    flexGrow: 1,
    backgroundColor: colors.slate[50],
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: alpha(colors.slate[200], 0.8),
  },
  tooltip: { backgroundColor: colors.slate[900], padding: 10, borderRadius: 12, marginBottom: 8, minHeight: 44, justifyContent: 'center' },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.slate[100],
  },
  closeButton: { paddingHorizontal: 12, paddingVertical: 6, backgroundColor: colors.slate[100], borderRadius: 8 },
});
