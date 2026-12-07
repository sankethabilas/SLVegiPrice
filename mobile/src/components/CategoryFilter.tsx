import React from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { Search } from 'lucide-react-native';
import { Category, CATEGORIES, Language, t } from '../shared';
import { colors, shadow, sinhalaFont } from '../theme';
import { Txt } from './Txt';

interface CategoryFilterProps {
  selectedCategory: Category;
  setSelectedCategory: (cat: Category) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  language: Language;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  language
}) => {
  return (
    <View style={styles.container}>

      {/* Category Pills */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pills}>
        {CATEGORIES.map(cat => {
          const isSelected = selectedCategory === cat.id;
          return (
            <Pressable
              key={cat.id}
              onPress={() => setSelectedCategory(cat.id)}
              style={[styles.pill, isSelected ? styles.pillOn : styles.pillOff]}
            >
              <Txt size={12} sans>{cat.icon}</Txt>
              <Txt size={12} weight="bold" color={isSelected ? colors.white : colors.slate[700]}>
                {language === 'en' ? cat.label_en : cat.label_si}
              </Txt>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Search Input Box */}
      <View style={styles.search}>
        <Search size={16} color={colors.slate[400]} />
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder={t('search_placeholder', language)}
          placeholderTextColor={colors.slate[400]}
          style={styles.input}
          returnKeyType="search"
        />
        {searchQuery !== '' && (
          <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
            <Txt size={12} weight="bold" color={colors.slate[400]} sans>✕</Txt>
          </Pressable>
        )}
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 12, marginBottom: 16 },
  pills: { gap: 8, paddingBottom: 4 },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    ...shadow.sm,
  },
  pillOn: { backgroundColor: colors.emerald[600], borderColor: colors.emerald[700], ...shadow.md },
  pillOff: { backgroundColor: colors.white, borderColor: colors.slate[200] },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.slate[200],
    borderRadius: 12,
    paddingHorizontal: 14,
    ...shadow.sm,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 13,
    color: colors.slate[900],
    fontFamily: sinhalaFont.regular,
  },
});
