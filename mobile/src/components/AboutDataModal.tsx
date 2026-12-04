import React from 'react';
import { Linking, Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { ExternalLink, Info, RefreshCw, X } from 'lucide-react-native';
import { Language, OFFICIAL_SOURCES } from '../shared';
import { alpha, colors, shadow } from '../theme';
import { Txt } from './Txt';

interface AboutDataModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const AboutDataModal: React.FC<AboutDataModalProps> = ({ isOpen, onClose }) => {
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
                <Txt size={16} weight="extrabold">දත්ත මූලාශ්‍ර සහ ක්‍රමවේදය (Data Provenance & Methodology)</Txt>
                <Txt size={12} color={colors.slate[500]}>"අද එළවළු මිල" යෙදුම මගින් පාරදෘශ්‍යභාවය සහ දත්ත නිරවද්‍යතාවය තහවුරු කරයි</Txt>
              </View>
              <Pressable onPress={onClose} hitSlop={10}>
                <X size={20} color={colors.slate[400]} />
              </Pressable>
            </View>

            {/* Update schedule */}
            <View style={styles.schedule}>
              <View style={[styles.row, { gap: 8 }]}>
                <RefreshCw size={16} color={colors.emerald[800]} />
                <Txt size={14} weight="bold" color={colors.emerald[800]}>යාවත්කාලීන වන ආකාරය (Update Schedule):</Txt>
              </View>
              <Txt size={12} color={colors.slate[700]} style={{ lineHeight: 20 }}>
                නිල මූලාශ්‍ර (දඹුල්ල විශේෂිත ආර්ථික මධ්‍යස්ථානය සහ HARTI) දිනකට වරක් නව තොග මිල නිකුත් කරයි. අපගේ ස්වයංක්‍රීය පද්ධතිය දිනපතා පෙ.ව. 6:00 සහ ප.ව. 6:00 (ශ්‍රී ලංකා වේලාව) මෙම මූලාශ්‍ර පරීක්ෂා කර නවතම මිල ප්‍රකාශයට පත් කරයි. දින 3 කට වඩා පැරණි මිල ඇති වෙළඳපොලවල් පෙන්වනු නොලැබේ. සල්ලර මිල යනු තොග මිල × 1.25 ලෙස ගණනය කළ ඇස්තමේන්තුවකි.
              </Txt>
            </View>

            {/* Official Sources List */}
            <Txt size={14} weight="bold" style={{ marginTop: 16, marginBottom: 10 }}>නිල රාජ්‍ය දත්ත මූලාශ්‍ර:</Txt>
            <View style={{ gap: 12 }}>
              {OFFICIAL_SOURCES.map(source => (
                <View key={source.website} style={styles.source}>
                  <View style={[styles.row, { justifyContent: 'space-between', gap: 8 }]}>
                    <Txt size={12} weight="bold" style={{ flex: 1 }}>{source.name_si}</Txt>
                    <Pressable onPress={() => Linking.openURL(source.website)} hitSlop={8}>
                      <ExternalLink size={15} color={colors.emerald[600]} />
                    </Pressable>
                  </View>
                  <Txt size={11} color={colors.slate[500]}>{source.description_si}</Txt>
                  <Txt size={10} weight="semibold" color={colors.emerald[600]}>සංඛ්‍යාතය: {source.update_frequency}</Txt>
                </View>
              ))}
            </View>

            <View style={styles.footer}>
              <Pressable onPress={onClose} style={styles.okButton}>
                <Txt size={12} weight="bold" color={colors.white}>තේරුණා, වසා දමන්න</Txt>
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
