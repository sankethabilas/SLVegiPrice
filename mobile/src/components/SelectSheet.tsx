import React from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { alpha, colors } from '../theme';
import { Txt } from './Txt';

export interface SelectOption {
  value: string;
  label: string;
  badge?: string;
}

interface SelectSheetProps {
  visible: boolean;
  title: string;
  options: SelectOption[];
  selected: string;
  onSelect: (value: string) => void;
  onClose: () => void;
}

// Bottom sheet replacement for the web app's dropdowns and <select>
export const SelectSheet: React.FC<SelectSheetProps> = ({ visible, title, options, selected, onSelect, onClose }) => {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={[styles.sheet, { paddingBottom: insets.bottom + 8 }]}>
          <View style={styles.titleRow}>
            <Txt size={11} weight="extrabold" color={colors.emerald[400]}>{title}</Txt>
          </View>
          <ScrollView style={{ maxHeight: 420 }}>
            {options.map(option => {
              const isSelected = option.value === selected;
              return (
                <Pressable
                  key={option.value}
                  onPress={() => { onSelect(option.value); onClose(); }}
                  style={[styles.option, isSelected && { backgroundColor: colors.emerald[800] }]}
                >
                  <Txt size={13} weight={isSelected ? 'bold' : 'regular'} color={isSelected ? colors.amber[300] : colors.slate[200]} style={{ flex: 1 }}>
                    {option.label}
                  </Txt>
                  {option.badge && (
                    <View style={styles.badge}>
                      <Txt size={9} color={colors.emerald[400]}>{option.badge}</Txt>
                    </View>
                  )}
                </Pressable>
              );
            })}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: alpha(colors.slate[900], 0.6), justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: colors.slate[900],
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderColor: alpha(colors.emerald[700], 0.8),
    paddingTop: 8,
  },
  titleRow: { paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.emerald[800] },
  option: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, gap: 8 },
  badge: { backgroundColor: colors.emerald[950], paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
});
