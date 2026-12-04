import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Linking, Pressable, ScrollView, StyleSheet, TextInput, View, ViewStyle } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { AlertTriangle, LocateFixed, MapPin, RefreshCw, Search } from 'lucide-react-native';
import {
  colomboHourKey,
  dailyRainLevel,
  fetchForecast,
  findRainWindows,
  Forecast,
  HourForecast,
  isPossibleRain,
  isRainHour,
  isThunder,
  Language,
  RainLevel,
  rainLevel,
  RainWindow,
  reverseGeocode,
  searchPlaces,
  t,
  toDate,
  WeatherPlace,
  weatherVisual
} from '../shared';
import { alpha, colors, shadow } from '../theme';
import { Txt } from './Txt';

interface WeatherForecastProps {
  language: Language;
}

// Same key as the web app's localStorage entry
const PLACE_KEY = 'weather_location';

const LOCALES: Record<Language, string> = { si: 'si-LK', en: 'en-LK', ta: 'ta-LK' };
const DAY_TAB_KEYS = ['weather_today', 'weather_tomorrow', 'weather_day_after'];

// Tailwind sky/blue/red shades used by the web weather view
const sky = { 50: '#f0f9ff', 100: '#e0f2fe', 300: '#7dd3fc', 800: '#075985' };
const blue = { 50: '#eff6ff', 200: '#bfdbfe', 500: '#3b82f6', 700: '#1d4ed8', 800: '#1e40af', 900: '#1e3a8a' };
const red = { 50: '#fef2f2', 100: '#fee2e2', 300: '#fca5a5', 500: '#ef4444', 800: '#991b1b' };

const LEVEL_BADGE: Record<RainLevel, { bg: string; fg: string }> = {
  none: { bg: colors.emerald[100], fg: colors.emerald[800] },
  light: { bg: sky[100], fg: sky[800] },
  moderate: { bg: blue[200], fg: blue[900] },
  heavy: { bg: blue[700], fg: colors.white }
};

const fmt = (date: Date, lang: Language, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(LOCALES[lang], { timeZone: 'Asia/Colombo', ...opts }).format(date);

const hourLabel = (time: string, lang: Language, addHours = 0) =>
  fmt(new Date(toDate(time).getTime() + addHours * 3600_000), lang, { hour: 'numeric', hour12: true });

const isNightHour = (time: string) => {
  const hh = Number(time.slice(11, 13));
  return hh < 6 || hh >= 18;
};

const Badge: React.FC<{ level: RainLevel; children: React.ReactNode }> = ({ level, children }) => (
  <View style={[styles.badge, { backgroundColor: LEVEL_BADGE[level].bg }]}>
    <Txt size={11} weight="bold" color={LEVEL_BADGE[level].fg}>{children}</Txt>
  </View>
);

const ProbBar: React.FC<{ prob: number; width?: ViewStyle['width'] }> = ({ prob, width = '100%' }) => (
  <View style={[styles.probTrack, { width }]}>
    <View style={[styles.probFill, { width: `${prob}%` }]} />
  </View>
);

export const WeatherForecast: React.FC<WeatherForecastProps> = ({ language }) => {
  const [place, setPlace] = useState<WeatherPlace | null>(null);
  const [forecast, setForecast] = useState<Forecast | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<'weather_loc_denied' | 'weather_loc_unavailable' | null>(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<WeatherPlace[] | null>(null);
  const [dayTab, setDayTab] = useState(0);
  const requestId = useRef(0);

  const load = async (p: WeatherPlace) => {
    const id = ++requestId.current;
    setIsLoading(true);
    setHasError(false);
    try {
      const data = await fetchForecast(p.lat, p.lon);
      if (id !== requestId.current) return; // a newer place was picked meanwhile
      setForecast(data);
      setUpdatedAt(new Date());
    } catch (e) {
      console.warn('Could not load weather forecast', e);
      if (id === requestId.current) setHasError(true);
    } finally {
      if (id === requestId.current) setIsLoading(false);
    }
  };

  const choosePlace = (p: WeatherPlace) => {
    setPlace(p);
    AsyncStorage.setItem(PLACE_KEY, JSON.stringify(p)).catch(() => {});
    setQuery('');
    setResults(null);
    setDayTab(0);
    load(p);
  };

  // `fallback` is passed on first mount, before the saved place has reached state
  const locate = async (fallback: WeatherPlace | null = place) => {
    setIsLocating(true);
    setLocationError(null);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocationError('weather_loc_denied');
        if (fallback) load(fallback);
        return;
      }
      // Same 15 s limit as the web app, so a weak GPS fix cannot leave the button spinning
      const pos = await Promise.race([
        Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High }),
        new Promise<never>((_, reject) => setTimeout(() => reject(new Error('Location timeout')), 15000))
      ]);
      const { latitude: lat, longitude: lon } = pos.coords;
      const name = await reverseGeocode(lat, lon).catch(() => null);
      choosePlace({ name: name ?? '', lat, lon, source: 'gps' });
    } catch (e) {
      console.warn('Could not get location', e);
      setLocationError('weather_loc_unavailable');
      if (fallback) load(fallback);
    } finally {
      setIsLocating(false);
    }
  };

  // GPS users get a fresh fix on every visit; a searched place is reused as-is
  useEffect(() => {
    AsyncStorage.getItem(PLACE_KEY)
      .then((raw) => (raw ? (JSON.parse(raw) as WeatherPlace) : null))
      .catch(() => null)
      .then((saved) => {
        setPlace(saved);
        if (!saved || saved.source === 'gps') locate(saved);
        else load(saved);
      });
  }, []);

  // Place search, debounced
  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setResults(null);
      return;
    }
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const found = await searchPlaces(q);
        if (!cancelled) setResults(found);
      } catch {
        if (!cancelled) setResults([]);
      }
    }, 300);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  const nowKey = colomboHourKey();
  const days = forecast?.days ?? [];

  const hoursForDay = (i: number): HourForecast[] =>
    !forecast || !days[i]
      ? []
      : forecast.hours.filter((h) => h.time.startsWith(days[i].date) && (i > 0 || h.time.slice(0, 13) >= nowKey));

  const rainWindows = useMemo(
    () => (forecast ? findRainWindows(forecast.hours.filter((h) => h.time.slice(0, 13) >= nowKey).slice(0, 72)) : []),
    [forecast, nowKey]
  );

  const dayName = (date: string) => {
    const i = days.findIndex((d) => d.date === date);
    return i >= 0 && i < 3 ? t(DAY_TAB_KEYS[i], language) : fmt(toDate(date), language, { weekday: 'long' });
  };

  const windowText = (w: RainWindow) => {
    const startDay = dayName(w.start.slice(0, 10));
    const endDay = dayName(w.end.slice(0, 10));
    const from = hourLabel(w.start, language);
    const to = hourLabel(w.end, language, 1);
    return startDay === endDay ? `${startDay} ${from} – ${to}` : `${startDay} ${from} – ${endDay} ${to}`;
  };

  const placeName = place ? place.name || t('weather_my_location', language) : null;

  return (
    <View style={styles.section}>
      {/* Title + location */}
      <View style={styles.card}>
        <View style={styles.titleRow}>
          <Txt size={20} weight="black">🌦️ {t('weather_title', language)}</Txt>
          {updatedAt && (
            <Pressable onPress={() => place && load(place)} disabled={isLoading} style={styles.row}>
              <RefreshCw size={13} color={isLoading ? colors.amber[500] : colors.slate[500]} />
              <Txt size={11} color={colors.slate[500]}>
                {t('weather_updated', language)}: {fmt(updatedAt, language, { hour: 'numeric', minute: '2-digit', hour12: true })}
              </Txt>
            </Pressable>
          )}
        </View>

        {placeName && (
          <View style={styles.row}>
            <MapPin size={20} color={colors.emerald[800]} />
            <Txt size={18} weight="bold" color={colors.emerald[800]} numberOfLines={1} style={{ flex: 1 }}>{placeName}</Txt>
          </View>
        )}

        <Pressable onPress={() => locate()} disabled={isLocating} style={[styles.locateButton, isLocating && { opacity: 0.6 }]}>
          {isLocating ? <ActivityIndicator size="small" color={colors.white} /> : <LocateFixed size={16} color={colors.white} />}
          <Txt size={14} weight="bold" color={colors.white}>
            {isLocating ? t('weather_locating', language) : t('weather_use_location', language)}
          </Txt>
        </Pressable>

        <View>
          <View style={styles.searchBox}>
            <Search size={16} color={colors.slate[400]} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder={t('weather_search_placeholder', language)}
              placeholderTextColor={colors.slate[400]}
              accessibilityLabel={t('weather_search_placeholder', language)}
              style={styles.searchInput}
              returnKeyType="search"
            />
          </View>
          {results && (
            <View style={styles.results}>
              {results.length === 0 && (
                <Txt size={13} color={colors.slate[500]} style={styles.resultItem}>{t('weather_no_results', language)}</Txt>
              )}
              {results.map((r) => (
                <Pressable key={`${r.lat},${r.lon}`} onPress={() => choosePlace(r)} style={[styles.row, styles.resultItem]}>
                  <MapPin size={16} color={colors.emerald[600]} />
                  <Txt size={14} color={colors.slate[800]} style={{ flex: 1 }}>{r.name}</Txt>
                </Pressable>
              ))}
            </View>
          )}
        </View>

        {locationError && (
          <View style={styles.locWarning}>
            <AlertTriangle size={16} color={colors.amber[800]} style={{ marginTop: 2 }} />
            <Txt size={13} color={colors.amber[800]} style={{ flex: 1 }}>{t(locationError, language)}</Txt>
          </View>
        )}
        {!place && !isLocating && !locationError && (
          <Txt size={13} color={colors.slate[500]}>{t('weather_pick_place', language)}</Txt>
        )}
      </View>

      {isLoading && !forecast && (
        <Txt size={14} color={colors.slate[500]} style={{ textAlign: 'center', paddingVertical: 40 }}>
          {t('weather_loading', language)}
        </Txt>
      )}

      {hasError && (
        <View style={styles.errorBox}>
          <Txt size={14} weight="bold" color={red[800]} style={{ flex: 1 }}>{t('weather_error', language)}</Txt>
          <Pressable onPress={() => place && load(place)} style={styles.retryButton}>
            <Txt size={13} weight="bold" color={colors.white}>{t('weather_retry', language)}</Txt>
          </Pressable>
        </View>
      )}

      {forecast && (
        <>
          {/* Rain alert: the most important thing on the page */}
          {rainWindows.length > 0 ? (
            <View style={styles.rainAlert} accessibilityRole="alert">
              <Txt size={18} weight="black" color={blue[900]} style={{ marginBottom: 10 }}>
                🌧️ {t('weather_rain_alert_title', language)}
              </Txt>
              <View style={{ gap: 8 }}>
                {rainWindows.map((w) => (
                  <View key={w.start} style={[styles.rainWindow, { borderLeftColor: w.thunder ? red[500] : blue[500] }]}>
                    <Txt size={16} weight="black">{w.thunder ? '⛈️' : '🌧️'} {windowText(w)}</Txt>
                    <View style={[styles.row, { flexWrap: 'wrap', marginTop: 4 }]}>
                      <Badge level={w.level}>{t(`rain_${w.level}`, language)}</Badge>
                      {w.thunder && (
                        <View style={[styles.badge, { backgroundColor: red[100] }]}>
                          <Txt size={11} weight="bold" color={red[800]}>⚡ {t('weather_thunder_warn', language)}</Txt>
                        </View>
                      )}
                      <Txt size={13} color={colors.slate[600]}>💧 {w.maxProb}% · {w.totalMm} mm</Txt>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          ) : (
            <View style={styles.noRain}>
              <Txt size={18} weight="black" color={colors.emerald[900]}>☀️ {t('weather_no_rain', language)}</Txt>
            </View>
          )}

          {/* Hour by hour: today / tomorrow / day after */}
          <View style={styles.card}>
            <Txt size={18} weight="black">🕐 {t('weather_hourly_title', language)}</Txt>
            <View style={styles.dayTabs} accessibilityRole="tablist">
              {DAY_TAB_KEYS.map((key, i) => {
                const hasRain = hoursForDay(i).some(isRainHour);
                const on = dayTab === i;
                return (
                  <Pressable
                    key={key}
                    accessibilityRole="tab"
                    accessibilityState={{ selected: on }}
                    onPress={() => setDayTab(i)}
                    style={[styles.dayTab, on && styles.dayTabOn]}
                  >
                    <Txt size={13} weight="bold" color={on ? colors.white : colors.slate[700]} style={{ textAlign: 'center' }}>
                      {t(key, language)}{hasRain ? ' 🌧️' : ''}
                    </Txt>
                    {days[i] && (
                      <Txt size={11} weight="medium" color={on ? colors.white : colors.slate[700]} style={{ opacity: 0.8 }}>
                        {fmt(toDate(days[i].date), language, { day: 'numeric', month: 'short' })}
                      </Txt>
                    )}
                  </Pressable>
                );
              })}
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingBottom: 4 }}>
              {hoursForDay(dayTab).map((h) => {
                const rain = isRainHour(h);
                const visual = weatherVisual(h.code, isNightHour(h.time));
                return (
                  <View
                    key={h.time}
                    accessibilityLabel={t(visual.key, language)}
                    style={[
                      styles.hourCard,
                      rain
                        ? [styles.hourRain, { borderColor: isThunder(h.code) ? red[500] : blue[500] }]
                        : isPossibleRain(h)
                          ? styles.hourPossible
                          : styles.hourDry
                    ]}
                  >
                    <Txt size={11} weight="bold" color={colors.slate[600]}>{hourLabel(h.time, language)}</Txt>
                    <Txt size={28} sans style={{ marginVertical: 2 }}>{visual.emoji}</Txt>
                    <Txt size={18} weight="black" sans>{h.temp}°</Txt>
                    <ProbBar prob={h.prob} />
                    <Txt size={11} weight="bold" color={rain ? blue[800] : colors.slate[500]} sans style={{ marginTop: 4 }}>💧 {h.prob}%</Txt>
                    {h.mm > 0 && <Txt size={11} weight="bold" color={blue[800]} sans>{h.mm} mm</Txt>}
                    {rainLevel(h.mm) === 'heavy' && <Txt size={10} weight="black" color={blue[700]}>{t('rain_heavy', language)}</Txt>}
                    <Txt size={10} color={colors.slate[500]} sans>💨 {h.wind}</Txt>
                  </View>
                );
              })}
            </ScrollView>
          </View>

          {/* Next week: days 4 to 10 */}
          <View style={styles.card}>
            <Txt size={18} weight="black">📅 {t('weather_next_week', language)}</Txt>
            {days.slice(3).map((d, i) => {
              const level = dailyRainLevel(d.mm, d.prob);
              const visual = weatherVisual(d.code);
              return (
                <View key={d.date} style={[styles.dayRow, i > 0 && styles.dayRowDivider, level !== 'none' && styles.dayRowRain]}>
                  <View style={[styles.row, { gap: 12 }]}>
                    <Txt size={28} sans>{visual.emoji}</Txt>
                    <View style={{ flex: 1 }}>
                      <Txt size={15} weight="black">
                        {fmt(toDate(d.date), language, { weekday: 'long' })}
                        <Txt size={11} weight="medium" color={colors.slate[500]}>
                          {'  '}{fmt(toDate(d.date), language, { day: 'numeric', month: 'short' })}
                        </Txt>
                      </Txt>
                      <Txt size={11} color={colors.slate[500]} numberOfLines={1}>{t(visual.key, language)}</Txt>
                    </View>
                    <Txt size={18} weight="black" sans>
                      {d.tMax}°<Txt size={13} color={colors.slate[500]} sans> / {d.tMin}°</Txt>
                    </Txt>
                  </View>
                  <View style={[styles.row, { flexWrap: 'wrap', marginTop: 8 }]}>
                    <ProbBar prob={d.prob} width={96} />
                    <Txt size={13} weight="bold" color={colors.slate[700]} sans>💧 {d.prob}%</Txt>
                    {d.mm > 0 && <Txt size={13} color={colors.slate[600]} sans>{d.mm} mm</Txt>}
                    <Badge level={level}>{isThunder(d.code) ? '⚡ ' : ''}{t(`rain_${level}`, language)}</Badge>
                    <Txt size={11} color={colors.slate[500]} sans>💨 {d.wind} km/h</Txt>
                  </View>
                </View>
              );
            })}
          </View>

          {/* Legend */}
          <View style={[styles.card, { gap: 8 }]}>
            <Txt size={14} weight="black">{t('weather_legend', language)}</Txt>
            <View style={styles.row}>
              <View style={[styles.swatch, styles.hourRain, { borderColor: blue[500] }]} />
              <Txt size={13} color={colors.slate[700]} style={{ flex: 1 }}>{t('weather_legend_rain_hour', language)}</Txt>
            </View>
            <View style={styles.row}>
              <View style={[styles.swatch, styles.hourPossible]} />
              <Txt size={13} color={colors.slate[700]} style={{ flex: 1 }}>{t('weather_legend_possible', language)}</Txt>
            </View>
            <View style={styles.row}>
              <View style={[styles.swatch, styles.hourRain, { borderColor: red[500] }]} />
              <Txt size={13} color={colors.slate[700]} style={{ flex: 1 }}>
                ⛈️ {t('w_thunder', language)} · ⚡ {t('weather_thunder_warn', language)}
              </Txt>
            </View>
            <Txt size={13} color={colors.slate[700]}>{t('weather_legend_chance', language)}</Txt>
            <Txt size={13} color={colors.slate[700]}>{t('weather_legend_wind', language)} (km/h)</Txt>
            <View style={[styles.row, { flexWrap: 'wrap' }]}>
              {(['none', 'light', 'moderate', 'heavy'] as RainLevel[]).map((l) => (
                <Badge key={l} level={l}>{t(`rain_${l}`, language)}</Badge>
              ))}
            </View>
            <Pressable onPress={() => Linking.openURL('https://open-meteo.com/')}>
              <Txt size={11} color={colors.slate[500]} style={{ textDecorationLine: 'underline' }}>
                {t('weather_source', language)}
              </Txt>
            </Pressable>
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  section: { gap: 20, paddingBottom: 24 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  card: {
    backgroundColor: colors.white, borderRadius: 24, borderWidth: 1, borderColor: colors.slate[200],
    padding: 16, gap: 12, ...shadow.sm,
  },
  titleRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  locateButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: colors.emerald[600], paddingHorizontal: 16, paddingVertical: 12, borderRadius: 16, ...shadow.md,
  },
  searchBox: {
    flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12,
    borderWidth: 1, borderColor: colors.slate[300], backgroundColor: colors.slate[50], borderRadius: 16,
  },
  searchInput: { flex: 1, paddingVertical: 12, fontSize: 14, color: colors.slate[900] },
  results: {
    marginTop: 4, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.slate[200],
    borderRadius: 16, paddingVertical: 4, ...shadow.xl,
  },
  resultItem: { paddingHorizontal: 16, paddingVertical: 10 },
  locWarning: {
    flexDirection: 'row', gap: 8, backgroundColor: colors.amber[50], borderWidth: 1, borderColor: colors.amber[300],
    borderRadius: 16, paddingHorizontal: 12, paddingVertical: 8,
  },
  errorBox: {
    flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: red[50], borderWidth: 1, borderColor: red[300],
    borderRadius: 16, paddingHorizontal: 16, paddingVertical: 12,
  },
  retryButton: { paddingHorizontal: 16, paddingVertical: 8, backgroundColor: colors.red[600], borderRadius: 12 },
  rainAlert: { borderRadius: 24, borderWidth: 2, borderColor: blue[500], backgroundColor: blue[50], padding: 16, ...shadow.sm },
  rainWindow: { backgroundColor: colors.white, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 10, borderLeftWidth: 8 },
  noRain: { borderRadius: 24, borderWidth: 2, borderColor: colors.emerald[500], backgroundColor: colors.emerald[50], padding: 16 },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999 },
  dayTabs: { flexDirection: 'row', gap: 8 },
  dayTab: {
    flex: 1, alignItems: 'center', paddingHorizontal: 4, paddingVertical: 8, borderRadius: 16,
    borderWidth: 2, borderColor: colors.slate[200], backgroundColor: colors.slate[50],
  },
  dayTabOn: { backgroundColor: colors.emerald[600], borderColor: colors.emerald[600] },
  hourCard: { width: 84, borderRadius: 16, padding: 8, alignItems: 'center' },
  hourRain: { backgroundColor: sky[100], borderWidth: 2 },
  hourPossible: { backgroundColor: sky[50], borderWidth: 2, borderStyle: 'dashed', borderColor: sky[300] },
  hourDry: { backgroundColor: alpha(colors.slate[50], 0.6), borderWidth: 1, borderColor: colors.slate[200] },
  probTrack: { height: 6, backgroundColor: colors.slate[200], borderRadius: 999, overflow: 'hidden', marginTop: 4 },
  probFill: { height: '100%', backgroundColor: blue[500] },
  dayRow: { paddingVertical: 12 },
  dayRowDivider: { borderTopWidth: 1, borderTopColor: colors.slate[200] },
  dayRowRain: { backgroundColor: alpha(sky[50], 0.6), marginHorizontal: -8, paddingHorizontal: 8, borderRadius: 12 },
  swatch: { width: 24, height: 24, borderRadius: 8 },
});
