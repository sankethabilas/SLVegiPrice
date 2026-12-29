import React from 'react';
import { Modal, Pressable, ScrollView, Share, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Calculator, Minus, Plus, Share2, ShoppingBag, Trash2, X } from 'lucide-react-native';
import { formatPrice, Language, localized, MARKETS, ShoppingItem, t, unitLabel } from '../shared';
import { colors, shadow } from '../theme';
import { Txt } from './Txt';

interface ShoppingListDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: ShoppingItem[];
  onUpdateQuantity: (vegId: string, quantity: number) => void;
  onRemoveItem: (vegId: string) => void;
  onClearList: () => void;
  language: Language;
  selectedMarketId: string;
}

export const ShoppingListDrawer: React.FC<ShoppingListDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearList,
  language,
  selectedMarketId
}) => {
  const insets = useSafeAreaInsets();
  const totalCost = items.reduce((sum, item) => sum + (item.quantity * item.pricePerUnit), 0);
  const selectedMarket = MARKETS.find(m => m.id === selectedMarketId) || MARKETS[0];

  // Phones can't print the page, so the list is shared as text instead
  const handleShare = () => {
    const lines = items.map(item =>
      `• ${localized(item, 'name', language)} – ${item.quantity} ${unitLabel(item.unit, language)} × ${formatPrice(item.pricePerUnit, language)} = ${formatPrice(item.quantity * item.pricePerUnit, language)}`
    );
    Share.share({
      message: `🛒 *${t('shopping_title', language)}* (${localized(selectedMarket, 'name', language)})\n${lines.join('\n')}\n💰 ${t('est_total', language)}: ${formatPrice(totalCost, language)}`
    });
  };

  return (
    <Modal visible={isOpen} animationType="slide" onRequestClose={onClose}>
      <View style={styles.screen}>

        {/* Top Bar */}
        <View style={[styles.topBar, { paddingTop: insets.top + 16 }]}>
          <View style={[styles.row, { gap: 10 }]}>
            <View style={styles.topIcon}>
              <ShoppingBag size={20} color={colors.amber[400]} />
            </View>
            <View>
              <Txt size={16} weight="extrabold" color={colors.white}>{t('shopping_title', language)}</Txt>
              <Txt size={12} color={colors.emerald[200]}>{t('share_market', language)}: {localized(selectedMarket, 'name', language)}</Txt>
            </View>
          </View>
          <Pressable onPress={onClose} hitSlop={10} style={{ padding: 6 }}>
            <X size={20} color={colors.emerald[200]} />
          </Pressable>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, gap: 12 }}>
          {items.length === 0 ? (
            <View style={styles.empty}>
              <Calculator size={48} color={colors.slate[300]} />
              <Txt size={14} color={colors.slate[400]}>{t('empty_list', language)}</Txt>
            </View>
          ) : (
            items.map(item => {
              const itemTotal = item.quantity * item.pricePerUnit;
              return (
                <View key={item.vegetable_id} style={styles.item}>
                  <View style={{ flex: 1 }}>
                    <Txt size={14} weight="bold">{localized(item, 'name', language)}</Txt>
                    <Txt size={12} color={colors.slate[500]} sans>{formatPrice(item.pricePerUnit, language)} / {unitLabel(item.unit, language)}</Txt>
                  </View>

                  {/* Quantity Stepper */}
                  <View style={styles.stepper}>
                    <Pressable onPress={() => onUpdateQuantity(item.vegetable_id, Math.max(0.25, item.quantity - 0.25))} hitSlop={6} style={{ padding: 4 }}>
                      <Minus size={14} color={colors.slate[500]} />
                    </Pressable>
                    <Txt size={12} weight="extrabold" color={colors.emerald[700]} sans style={{ width: 52, textAlign: 'center' }}>
                      {item.quantity} kg
                    </Txt>
                    <Pressable onPress={() => onUpdateQuantity(item.vegetable_id, item.quantity + 0.25)} hitSlop={6} style={{ padding: 4 }}>
                      <Plus size={14} color={colors.slate[500]} />
                    </Pressable>
                  </View>

                  {/* Subtotal & Delete */}
                  <View style={{ alignItems: 'flex-end' }}>
                    <Txt size={14} weight="extrabold" sans>{formatPrice(itemTotal, language)}</Txt>
                    <Pressable onPress={() => onRemoveItem(item.vegetable_id)} hitSlop={8} style={{ marginTop: 4 }} accessibilityLabel={t('remove', language)}>
                      <Trash2 size={15} color={colors.red[400]} />
                    </Pressable>
                  </View>
                </View>
              );
            })
          )}
        </ScrollView>

        {/* Footer & Total */}
        {items.length > 0 && (
          <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
            <View style={styles.totalBox}>
              <View>
                <Txt size={12} color={colors.emerald[300]}>{t('est_total', language)}:</Txt>
                <Txt size={24} weight="black" color={colors.amber[400]} sans>{formatPrice(totalCost, language)}</Txt>
              </View>
              <Pressable onPress={handleShare} style={styles.shareButton}>
                <Share2 size={16} color={colors.emerald[950]} />
                <Txt size={12} weight="bold" color={colors.emerald[950]}>{t('share', language)}</Txt>
              </Pressable>
            </View>

            <Pressable onPress={onClearList} style={{ paddingVertical: 8, alignItems: 'center' }}>
              <Txt size={12} weight="bold" color={colors.slate[500]}>{t('clear_list', language)}</Txt>
            </Pressable>
          </View>
        )}

      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  row: { flexDirection: 'row', alignItems: 'center' },
  topBar: {
    backgroundColor: colors.emerald[900],
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.emerald[800],
  },
  topIcon: { padding: 8, backgroundColor: colors.emerald[800], borderRadius: 12 },
  empty: { paddingVertical: 48, alignItems: 'center', gap: 12 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.slate[50],
    borderWidth: 1,
    borderColor: colors.slate[200],
    borderRadius: 16,
    padding: 14,
    ...shadow.sm,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.slate[200],
  },
  footer: { padding: 16, backgroundColor: colors.slate[100], borderTopWidth: 1, borderTopColor: colors.slate[200], gap: 8 },
  totalBox: {
    backgroundColor: colors.emerald[900],
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...shadow.md,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.amber[500],
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
});
