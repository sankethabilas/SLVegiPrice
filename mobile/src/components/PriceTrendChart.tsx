import React, { useState } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, Line, LinearGradient, Path, Stop, Text as SvgText } from 'react-native-svg';
import { Calendar, TrendingDown, TrendingUp, X } from 'lucide-react-native';
import { currency, ForecastItem, forecastLabel, formatDate, formatPrice, Language, localized, t, Vegetable } from '../shared';
import { imageSource } from '../data';
import { alpha, colors, shadow, sinhalaFont } from '../theme';
import { Txt } from './Txt';

interface PriceTrendChartProps {
  vegetable: Vegetable | null;
  language: Language;
  // Dambulla forecast made from the latest price shown; omitted when there is none
  forecast?: ForecastItem;
  onClose: () => void;
}

const CHART_HEIGHT = 240;
const PAD = { top: 16, right: 12, bottom: 28, left: 52 };
const DAY_MS = 86_400_000;
// Next month is too far out for the chart line; it shows as a card only
const CHART_MAX_H = 7;

const toDay = (iso: string) => Date.parse(`${iso}T00:00:00Z`) / DAY_MS;

interface ChartPoint {
  date: string;
  day: number;
  price: number;
  low?: number;
  high?: number;
  isForecast?: boolean;
}

// Same content as the web app's inline trend section, shown as a full-screen sheet
export const PriceTrendChart: React.FC<PriceTrendChartProps> = ({ vegetable, language, forecast, onClose }) => {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={!!vegetable} animationType="slide" onRequestClose={onClose} presentationStyle="fullScreen">
      {vegetable && (
        <View style={[styles.screen, { paddingTop: insets.top }]}>
          <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 24 }}>
            <TrendContent vegetable={vegetable} language={language} forecast={forecast} onClose={onClose} />
          </ScrollView>
        </View>
      )}
    </Modal>
  );
};

const TrendContent: React.FC<{ vegetable: Vegetable; language: Language; forecast?: ForecastItem; onClose: () => void }> = ({ vegetable, language, forecast, onClose }) => {
  const [width, setWidth] = useState(0);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Calculate high, low, avg
  const prices = vegetable.history.map(h => h.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const avgPrice = Math.round(prices.reduce((a, b) => a + b, 0) / prices.length);
  const latestPrice = prices[prices.length - 1];

  // Real prices on a date axis (market days have gaps), then the forecast from the latest real price
  const points: ChartPoint[] = vegetable.history.map(h => ({ date: h.date, day: toDay(h.date), price: h.price }));
  const forecastPoints: ChartPoint[] = (forecast?.forecasts ?? [])
    .filter(f => f.h <= CHART_MAX_H && !f.range_only)
    .map(f => ({ date: f.date, day: toDay(f.date), price: f.price, low: f.low, high: f.high, isForecast: true }));
  const allPoints = [...points, ...forecastPoints];
  const lastReal = points[points.length - 1];

  // Y domain with a little headroom, like recharts' 'auto'
  const lows = [...prices, ...forecastPoints.map(p => p.low ?? p.price)];
  const highs = [...prices, ...forecastPoints.map(p => p.high ?? p.price)];
  const span = Math.max(Math.max(...highs) - Math.min(...lows), 1);
  const yMin = Math.max(0, Math.floor((Math.min(...lows) - span * 0.15) / 10) * 10);
  const yMax = Math.ceil((Math.max(...highs) + span * 0.15) / 10) * 10;
  const plotW = Math.max(width - PAD.left - PAD.right, 1);
  const plotH = CHART_HEIGHT - PAD.top - PAD.bottom;
  const dayMin = allPoints[0]?.day ?? 0;
  const daySpan = (allPoints[allPoints.length - 1]?.day ?? 0) - dayMin;
  const x = (day: number) => PAD.left + (daySpan > 0 ? ((day - dayMin) / daySpan) * plotW : plotW / 2);
  const y = (v: number) => PAD.top + (1 - (v - yMin) / (yMax - yMin || 1)) * plotH;

  const linePath = points.map((p, i) => `${i ? 'L' : 'M'}${x(p.day)},${y(p.price)}`).join(' ');
  const areaPath = `${linePath} L${x(lastReal.day)},${PAD.top + plotH} L${x(points[0].day)},${PAD.top + plotH} Z`;
  const forecastLine = forecastPoints.length
    ? [lastReal, ...forecastPoints].map((p, i) => `${i ? 'L' : 'M'}${x(p.day)},${y(p.price)}`).join(' ')
    : '';
  const bandPath = forecastPoints.length
    ? `M${x(lastReal.day)},${y(lastReal.price)} ${forecastPoints.map(p => `L${x(p.day)},${y(p.high ?? p.price)}`).join(' ')} ` +
      `${[...forecastPoints].reverse().map(p => `L${x(p.day)},${y(p.low ?? p.price)}`).join(' ')} Z`
    : '';
  const yTicks = [0, 1, 2, 3, 4].map(i => yMin + ((yMax - yMin) * i) / 4);
  const labelEvery = Math.ceil(allPoints.length / 5);

  // Nearest point (real or forecast) to the touch
  const handleTouch = (touchX: number) => {
    let best = 0;
    allPoints.forEach((p, i) => { if (Math.abs(x(p.day) - touchX) < Math.abs(x(allPoints[best].day) - touchX)) best = i; });
    setActiveIndex(best);
  };

  const active = activeIndex !== null ? allPoints[activeIndex] : null;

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

      {/* Forecast Cards */}
      {forecast && (
        <View style={{ marginBottom: 16 }}>
          <View style={styles.forecastHeader}>
            <Txt size={14} weight="bold" color={colors.slate[800]} style={{ flexShrink: 1 }}>{t('forecast_title', language)}</Txt>
            <View style={styles.estimateBadge}>
              <Txt size={11} weight="bold" color={colors.sky[800]}>{t('forecast_estimate', language)}</Txt>
            </View>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10 }}>
            {forecast.forecasts.map(f => {
              const diff = f.price - forecast.base_price;
              return (
                <View key={f.h} style={styles.forecastCard}>
                  <Txt size={11} weight="bold" color={colors.slate[700]}>{forecastLabel(f.h, language)}</Txt>
                  <Txt size={11} color={colors.slate[600]} style={{ marginBottom: 4 }}>{formatDate(f.date, language)}</Txt>
                  {f.range_only ? (
                    <>
                      <Txt size={14} weight="extrabold" color={colors.slate[800]} sans>{currency(language)} {f.low}–{f.high}</Txt>
                      <Txt size={11} color={colors.amber[800]}>{t('forecast_low_confidence', language)}</Txt>
                    </>
                  ) : (
                    <>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                        <Txt size={16} weight="extrabold" color={colors.sky[800]} sans>{formatPrice(f.price, language)}</Txt>
                        {diff > 0 && <TrendingUp size={14} color={colors.red[600]} />}
                        {diff < 0 && <TrendingDown size={14} color={colors.emerald[600]} />}
                      </View>
                      <Txt size={11} color={colors.slate[600]} sans>{f.low}–{f.high}</Txt>
                    </>
                  )}
                  <Txt size={10} color={colors.slate[600]} style={{ marginTop: 4 }}>
                    {t('forecast_typical_error', language).replace('{n}', String(f.typical_error_pct))}
                  </Txt>
                </View>
              );
            })}
          </ScrollView>
        </View>
      )}

      {/* Tooltip for the tapped point */}
      <View style={styles.tooltip}>
        {active ? (
          <>
            <Txt size={12} weight="bold" color={colors.emerald[400]}>{formatDate(active.date, language)}</Txt>
            {active.isForecast ? (
              <Txt size={12} color={colors.white}>
                {t('forecast_legend', language)}: <Txt size={12} weight="bold" color={colors.white}>{currency(language)} {active.price} / kg</Txt>
                {`  (${t('forecast_range', language)}: ${active.low}–${active.high})`}
              </Txt>
            ) : (
              <Txt size={12} color={colors.white}>{t('chart_avg_price', language)} <Txt size={12} weight="bold" color={colors.white}>{currency(language)} {active.price} / kg</Txt></Txt>
            )}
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

            {allPoints.map((h, i) => (i % labelEvery === 0 || i === allPoints.length - 1) && (
              <SvgText key={h.date} x={x(h.day)} y={CHART_HEIGHT - 8} fontSize={10} fill={colors.slate[500]} textAnchor="middle" fontFamily={sinhalaFont.regular}>
                {formatDate(h.date, language)}
              </SvgText>
            ))}

            <Path d={areaPath} fill="url(#colorPrice)" />
            <Path d={linePath} stroke={colors.chart} strokeWidth={3} fill="none" strokeLinejoin="round" />
            {forecastPoints.length > 0 && (
              <>
                <Path d={bandPath} fill={colors.forecast} fillOpacity={0.15} />
                <Path d={forecastLine} stroke={colors.forecast} strokeWidth={2.5} strokeDasharray="6 4" fill="none" strokeLinejoin="round" />
              </>
            )}

            {/* Average reference line */}
            <Line x1={PAD.left} x2={width - PAD.right} y1={y(avgPrice)} y2={y(avgPrice)} stroke={colors.amber[500]} strokeDasharray="3 3" />
            <SvgText x={width - PAD.right} y={y(avgPrice) - 5} fontSize={10} fill={colors.amber[500]} textAnchor="end" fontFamily={sinhalaFont.regular}>
              {`${t('chart_mean', language)} ${currency(language)}${avgPrice}`}
            </SvgText>

            {activeIndex !== null && (
              <>
                <Line x1={x(allPoints[activeIndex].day)} x2={x(allPoints[activeIndex].day)} y1={PAD.top} y2={PAD.top + plotH} stroke={colors.slate[300]} />
                <Circle cx={x(allPoints[activeIndex].day)} cy={y(allPoints[activeIndex].price)} r={6} fill={allPoints[activeIndex].isForecast ? colors.forecast : '#059669'} stroke={colors.white} strokeWidth={2} />
              </>
            )}
          </Svg>
        )}
      </View>

      <View style={styles.footer}>
        <Txt size={11} color={colors.slate[500]} style={{ flex: 1 }}>
          * {t('chart_footnote', language)}
          {forecast ? `\n* ${t('forecast_note', language)}` : ''}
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
  forecastHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  estimateBadge: { backgroundColor: colors.sky[100], paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  forecastCard: {
    width: 128,
    backgroundColor: colors.sky[50],
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.sky[200],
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
