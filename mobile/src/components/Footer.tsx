import React from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ShieldCheck } from 'lucide-react-native';
import { CONTACT_EMAIL, Language, LEGAL_DOCS, LIVE_SITE_URL, OPERATOR_NAME, t } from '../shared';
import { SITE_URL } from '../data';
import { alpha, colors } from '../theme';
import { Txt } from './Txt';

interface FooterProps {
  language: Language;
  onOpenAbout: () => void;
}

export const Footer: React.FC<FooterProps> = ({ language, onOpenAbout }) => {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.footer, { paddingBottom: 40 + insets.bottom }]}>

      {/* Brand & Provenance Note */}
      <View style={styles.row}>
        <Txt size={22} sans>🥗</Txt>
        <Txt size={17} weight="black" color={colors.white}>{t('app_title', language)}</Txt>
        <View style={styles.version}>
          <Txt size={11} color={colors.emerald[200]} sans>v1.0</Txt>
        </View>
      </View>
      <Txt size={12} color={alpha(colors.emerald[300], 0.8)} style={{ textAlign: 'center' }}>
        {t('footer_provenance', language)}
      </Txt>

      {/* Links & Attribution */}
      <Pressable onPress={onOpenAbout} style={[styles.row, { marginTop: 8 }]}>
        <ShieldCheck size={16} color={colors.amber[400]} />
        <Txt size={12} weight="bold" color={colors.amber[400]}>{t('footer_sources_link', language)}</Txt>
      </Pressable>
      <Txt size={12} color={alpha(colors.emerald[300], 0.8)} style={{ textAlign: 'center' }}>
        {t('footer_not_affiliated', language)}
      </Txt>
      <Pressable onPress={() => Linking.openURL(`mailto:${CONTACT_EMAIL}`)} accessibilityRole="link">
        <Txt size={12} color={alpha(colors.emerald[300], 0.8)} style={{ textAlign: 'center' }}>
          {t('footer_operator', language).replace('{name}', OPERATOR_NAME)} · {CONTACT_EMAIL}
        </Txt>
      </Pressable>

      {/* Legal pages live on the website (English) */}
      <View style={[styles.row, { flexWrap: 'wrap', justifyContent: 'center', columnGap: 16 }]}>
        {LEGAL_DOCS.map((doc) => (
          <Pressable
            key={doc}
            accessibilityRole="link"
            onPress={() => Linking.openURL(`${(SITE_URL ?? LIVE_SITE_URL).replace(/\/$/, '')}/#${doc}`)}
          >
            <Txt size={12} color={colors.emerald[200]} style={{ textDecorationLine: 'underline' }}>{t(`footer_${doc}`, language)}</Txt>
          </Pressable>
        ))}
      </View>
      <Txt size={11} color={colors.emerald[400]}>© {new Date().getFullYear()} {OPERATOR_NAME}. {t('footer_rights', language)}</Txt>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    backgroundColor: colors.emerald[950],
    paddingTop: 40,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: colors.emerald[800],
    alignItems: 'center',
    gap: 8,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  version: {
    backgroundColor: colors.emerald[800],
    paddingHorizontal: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.emerald[700],
  },
});
