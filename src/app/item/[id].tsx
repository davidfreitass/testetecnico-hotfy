import { useLocalSearchParams } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { ItemImage } from '@/components/ItemImage';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Screen } from '@/components/Screen';
import { colors, radius, spacing } from '@/constants/theme';
import { ITEMS } from '@/data/items';
import { trackEvent } from '@/services/analytics';

export default function ItemDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = ITEMS.find((candidate) => candidate.id === id);

  if (item === undefined) {
    return (
      <Screen>
        <Text style={styles.name}>Item não encontrado.</Text>
      </Screen>
    );
  }

  // Abre o site do parceiro dentro do app (aba do navegador do sistema).
  async function openPartner() {
    if (item === undefined) return;
    trackEvent('external_link_clicked', { item_id: item.id, partner: item.partner, url: item.url });
    await WebBrowser.openBrowserAsync(item.url);
  }

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <ItemImage item={item} style={styles.hero} />
        <Text style={styles.meta}>
          {item.category} · {item.kind === 'skin' ? 'Skin' : 'Periférico'}
        </Text>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description}>{item.description}</Text>

        <View style={styles.infoBox}>
          <Text style={styles.infoLabel}>Faixa de preço</Text>
          <Text style={styles.infoValue}>{item.priceLabel}</Text>
          <Text style={styles.infoLabel}>Loja parceira</Text>
          <Text style={styles.infoValue}>{item.partner}</Text>
        </View>

        <PrimaryButton label={`Ver na ${item.partner}`} onPress={() => void openPartner()} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md },
  hero: { height: 220, borderRadius: radius.lg },
  meta: { color: colors.primary, fontSize: 14, fontWeight: '700' },
  name: { color: colors.text, fontSize: 28, fontWeight: '800' },
  description: { color: colors.text, fontSize: 17, lineHeight: 26 },
  infoBox: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.xs,
  },
  infoLabel: { color: colors.textMuted, fontSize: 13 },
  infoValue: { color: colors.text, fontSize: 17, fontWeight: '600', marginBottom: spacing.sm },
});
