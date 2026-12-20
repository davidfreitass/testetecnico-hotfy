import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ItemImage } from '@/components/ItemImage';
import { colors, radius, spacing } from '@/constants/theme';
import type { Item } from '@/types';

type Props = {
  item: Item;
  featured?: boolean; // true = item mais indicado (card maior, com selo)
  onPress: () => void;
};

// Card de um item: foto (ou cor do item, se não houver foto) e informações.
export function ItemCard({ item, featured = false, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, featured && styles.featured, pressed && styles.pressed]}
    >
      <ItemImage item={item} style={featured ? styles.imageFeatured : styles.image} />
      <View style={styles.body}>
        {featured && <Text style={styles.badge}>MAIS INDICADO</Text>}
        <Text style={[styles.name, featured && styles.nameFeatured]}>{item.name}</Text>
        <Text style={styles.meta}>
          {item.category} · {item.priceLabel}
        </Text>
        {featured && <Text style={styles.description}>{item.description}</Text>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
  },
  featured: { borderColor: colors.primary, borderWidth: 2, flexDirection: 'column', alignItems: 'stretch' },
  pressed: { opacity: 0.7 },
  image: { width: 96, height: 72 },
  imageFeatured: { width: '100%', height: 180 },
  body: { flex: 1, padding: spacing.md, gap: spacing.xs },
  badge: { color: colors.primary, fontSize: 12, fontWeight: '800', letterSpacing: 1 },
  name: { color: colors.text, fontSize: 17, fontWeight: '700' },
  nameFeatured: { fontSize: 22 },
  meta: { color: colors.textMuted, fontSize: 14 },
  description: { color: colors.text, fontSize: 15, lineHeight: 22, marginTop: spacing.sm },
});
