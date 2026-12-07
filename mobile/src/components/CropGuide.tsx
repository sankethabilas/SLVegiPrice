import React, { useEffect, useState } from 'react';
import { Image, Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { ChevronDown, ExternalLink } from 'lucide-react-native';
import { CropGuide as CropGuideData, GUIDE_SECTION_KEYS, GuideSectionKey, Language, t, Vegetable } from '../shared';
import { BUNDLED_GUIDES, fetchCropGuides, imageSource } from '../data';
import { alpha, colors, shadow } from '../theme';
import { Txt } from './Txt';

interface CropGuideProps {
  vegetables: Vegetable[];
  language: Language;
}

// "- " lines render as bullets, other lines as paragraphs
const GuideText: React.FC<{ text: string }> = ({ text }) => (
  <View style={{ gap: 6 }}>
    {text.split('\n').filter((l) => l.trim()).map((line, i) =>
      line.startsWith('- ') ? (
        <View key={i} style={styles.bullet}>
          <Txt size={13} weight="black" color={colors.emerald[600]}>•</Txt>
          <Txt size={13} color={colors.slate[700]} style={{ flex: 1 }}>{line.slice(2)}</Txt>
        </View>
      ) : (
        <Txt key={i} size={13} color={colors.slate[700]}>{line}</Txt>
      )
    )}
  </View>
);

export const CropGuide: React.FC<CropGuideProps> = ({ vegetables, language }) => {
  // Start from the copy bundled at build time, then refresh from the published file
  const [guides, setGuides] = useState<CropGuideData[]>(BUNDLED_GUIDES);
  const [selectedId, setSelectedId] = useState<string>(vegetables[0]?.id ?? '');
  const [openKey, setOpenKey] = useState<GuideSectionKey | null>(GUIDE_SECTION_KEYS[0]);

  useEffect(() => {
    fetchCropGuides().then((live) => live && setGuides(live)).catch(() => {});
  }, []);

  const veg = vegetables.find((v) => v.id === selectedId) ?? vegetables[0];
  const guide = guides.find((g) => g.id === veg?.id);
  const sections = guide ? GUIDE_SECTION_KEYS.flatMap((key) => guide.sections.filter((s) => s.key === key)) : [];
  const sourceUrl = guide && ((language === 'si' && guide.source_url_si) || (language === 'ta' && guide.source_url_ta) || guide.source_url);
  const vegName = (v: Vegetable) => (language === 'si' ? v.name_si : language === 'ta' ? v.name_ta : v.name_en);

  const selectCrop = (id: string) => {
    setSelectedId(id);
    setOpenKey(GUIDE_SECTION_KEYS[0]);
  };

  return (
    <View style={styles.section}>
      {/* Title + crop picker */}
      <View style={styles.card}>
        <Txt size={20} weight="black">🌱 {t('guide_title', language)}</Txt>
        <Txt size={12} weight="bold" color={colors.slate[500]}>{t('guide_pick_crop', language)}</Txt>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {vegetables.map((v) => {
            const on = v.id === veg?.id;
            return (
              <Pressable
                key={v.id}
                onPress={() => selectCrop(v.id)}
                accessibilityRole="button"
                accessibilityState={{ selected: on }}
                style={[styles.chip, on && styles.chipOn]}
              >
                <Image source={imageSource(v.image)} style={styles.chipImage} />
                <Txt size={13} weight="bold" color={on ? colors.white : colors.slate[700]}>{vegName(v)}</Txt>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {veg && (
        <View style={{ gap: 12 }}>
          <View style={[styles.row, { gap: 12 }]}>
            <Image source={imageSource(veg.image)} style={styles.heroImage} />
            <View style={{ flex: 1 }}>
              <Txt size={18} weight="black">{vegName(veg)}</Txt>
              <Txt size={11} color={colors.slate[500]}>{t('guide_credit', language)}</Txt>
            </View>
          </View>

          {language === 'ta' && guide && (
            <Txt size={12} color={colors.slate[600]} style={styles.note}>{t('guide_ta_note', language)}</Txt>
          )}

          {sections.length === 0 && <Txt size={13} color={colors.slate[500]}>{t('guide_empty', language)}</Txt>}

          {sections.map((s) => {
            const open = openKey === s.key;
            return (
              <View key={s.key} style={styles.accordion}>
                <Pressable
                  onPress={() => setOpenKey(open ? null : s.key)}
                  accessibilityRole="button"
                  accessibilityState={{ expanded: open }}
                  style={styles.accordionHead}
                >
                  <Txt size={15} weight="black" color={colors.emerald[800]} style={{ flex: 1 }}>{t(`guide_${s.key}`, language)}</Txt>
                  <ChevronDown size={16} color={colors.emerald[800]} style={open ? { transform: [{ rotate: '180deg' }] } : undefined} />
                </Pressable>
                {open && (
                  <View style={styles.accordionBody}>
                    <GuideText text={language === 'si' ? s.si : s.en} />
                    {(s.key === 'pests' || s.key === 'diseases') && (
                      <Txt size={12} weight="bold" color={colors.amber[900]} style={styles.warning}>
                        ⚠️ {t('guide_pesticide_note', language)}
                      </Txt>
                    )}
                  </View>
                )}
              </View>
            );
          })}

          {sourceUrl && (
            <Pressable onPress={() => Linking.openURL(sourceUrl)} accessibilityRole="link" style={styles.row}>
              <ExternalLink size={16} color={colors.emerald[700]} />
              <Txt size={13} weight="bold" color={colors.emerald[700]} style={{ flex: 1 }}>{t('guide_source', language)}</Txt>
            </Pressable>
          )}
        </View>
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
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 8, paddingLeft: 4, paddingRight: 12, paddingVertical: 4,
    borderRadius: 16, borderWidth: 1, borderColor: colors.slate[200], backgroundColor: colors.slate[50],
  },
  chipOn: { backgroundColor: colors.emerald[600], borderColor: colors.emerald[600], ...shadow.md },
  chipImage: { width: 32, height: 32, borderRadius: 12, backgroundColor: colors.white },
  heroImage: { width: 56, height: 56, borderRadius: 16, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.slate[200] },
  note: { backgroundColor: colors.slate[50], borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 },
  accordion: { backgroundColor: colors.white, borderRadius: 16, borderWidth: 1, borderColor: colors.slate[200], ...shadow.sm },
  accordionHead: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingVertical: 12 },
  accordionBody: { paddingHorizontal: 16, paddingBottom: 16 },
  bullet: { flexDirection: 'row', gap: 8, paddingLeft: 4 },
  warning: {
    marginTop: 12, backgroundColor: colors.amber[50], borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8,
    borderWidth: 1, borderColor: alpha(colors.amber[300], 0.6),
  },
});
