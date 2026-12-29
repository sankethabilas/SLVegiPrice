import React from 'react';
import { Linking, Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { ExternalLink, Info, RefreshCw, X } from 'lucide-react-native';
import { Language, localized, OFFICIAL_SOURCES, t } from '../shared';
import { alpha, colors, shadow } from '../theme';
import { Txt } from './Txt';

interface AboutDataModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const AboutDataModal: React.FC<AboutDataModalProps> = ({ isOpen, onClose, language }) => {
  return (
    <Modal visible={isOpen} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <ScrollView contentContainerStyle={{ padding: 20 }}>

            <View style={styles.headerRow}>
              <View style={styles.headerIcon}>
                <Info size={22} color={colors.emerald[600]} />
              </View>
              <View style={{ flex: 1 }}>
                <Txt size={16} weight="extrabold">{t('about_title', language)}</Txt>
                <Txt size={12} color={colors.slate[500]}>{t('about_subtitle', language)}</Txt>
              </View>
              <Pressable onPress={onClose} hitSlop={10}>
                <X size={20} color={colors.slate[400]} />
              </Pressable>
            </View>

            {/* Update schedule */}
            <View style={styles.schedule}>
              <View style={[styles.row, { gap: 8 }]}>
                <RefreshCw size={16} color={colors.emerald[800]} />
                <Txt size={14} weight="bold" color={colors.emerald[800]}>{t('about_schedule_title', language)}</Txt>
              </View>
              <Txt size={12} color={colors.slate[700]} style={{ lineHeight: 20 }}>
                {t('about_schedule_body', language)}
              </Txt>
            </View>

            {/* How the price forecast works and how far to trust it */}
            <View style={[styles.schedule, { marginTop: 12, backgroundColor: colors.sky[50], borderColor: colors.sky[200] }]}>
              <Txt size={14} weight="bold" color={colors.sky[800]}>{t('about_forecast_title', language)}</Txt>
              <Txt size={12} color={colors.slate[700]} style={{ lineHeight: 20 }}>
                {t('about_forecast_body', language)}
              </Txt>
            </View>

            {/* Official Sources List */}
            <Txt size={14} weight="bold" style={{ marginTop: 16, marginBottom: 10 }}>{t('about_sources_title', language)}</Txt>
            <View style={{ gap: 12 }}>
              {OFFICIAL_SOURCES.map(source => (
                <View key={source.website} style={styles.source}>
                  <View style={[styles.row, { justifyContent: 'space-between', gap: 8 }]}>
                    <Txt size={12} weight="bold" style={{ flex: 1 }}>{localized(source, 'name', language)}</Txt>
                    <Pressable onPress={() => Linking.openURL(source.website)} hitSlop={8}>
                      <ExternalLink size={15} color={colors.emerald[600]} />
                    </Pressable>
                  </View>
                  <Txt size={11} color={colors.slate[500]}>{localized(source, 'description', language)}</Txt>
                  <Txt size={10} weight="semibold" color={colors.emerald[600]}>{t('source_frequency', language)}: {t('freq_daily', language)}</Txt>
                </View>
              ))}
            </View>

            <View style={styles.footer}>
              <Pressable onPress={onClose} style={styles.okButton}>
                <Txt size={12} weight="bold" color={colors.white}>{t('about_ok_close', language)}</Txt>
              </Pressable>
            </View>

          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: alpha(colors.slate[900], 0.6), justifyContent: 'center', padding: 16 },
  card: {
    maxHeight: '90%',
    backgroundColor: colors.white,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.slate[200],
    ...shadow.xl,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  headerRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 20 },
  headerIcon: {
    padding: 12,
    backgroundColor: alpha(colors.emerald[500], 0.2),
    borderRadius: 16,
    borderWidth: 1,
    borderColor: alpha(colors.emerald[500], 0.3),
  },
  schedule: {
    backgroundColor: colors.emerald[50],
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.emerald[200],
    gap: 8,
  },
  source: {
    backgroundColor: colors.slate[50],
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.slate[200],
    gap: 4,
  },
  footer: { marginTop: 16, paddingTop: 16, borderTopWidth: 1, borderTopColor: colors.slate[100], alignItems: 'flex-end' },
  okButton: { paddingHorizontal: 20, paddingVertical: 10, backgroundColor: colors.emerald[600], borderRadius: 12, ...shadow.md },
});
