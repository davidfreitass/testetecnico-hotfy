import { router } from 'expo-router';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AdBanner } from '@/components/AdBanner';
import { ItemCard } from '@/components/ItemCard';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Screen } from '@/components/Screen';
import { colors, spacing } from '@/constants/theme';
import { useRecommendation } from '@/hooks/useRecommendation';
import { useAds } from '@/providers/AdsProvider';

const FEATURED_COUNT = 3;

// Tela que aparece ao tocar em "Responder quiz" quando já existe um resultado salvo:
// destaques, acesso ao último resultado e opção de refazer o quiz.
export default function PreviousScreen() {
  const state = useRecommendation();
  const { showInterstitialIfAllowed } = useAds();

  if (state.status === 'loading') {
    return (
      <Screen>
        <ActivityIndicator color={colors.primary} />
      </Screen>
    );
  }

  const featured = state.status === 'ready' ? state.results.slice(0, FEATURED_COUNT) : [];

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Seu último resultado</Text>
        <Text style={styles.subtitle}>Em destaque para você</Text>

        {featured.map((entry) => (
          <ItemCard
            key={entry.item.id}
            item={entry.item}
            onPress={() =>
              showInterstitialIfAllowed(() =>
                router.push({ pathname: '/item/[id]', params: { id: entry.item.id } }),
              )
            }
          />
        ))}

        <View style={styles.actions}>
          <PrimaryButton label="Ver último resultado" onPress={() => router.push('/result')} />
          <PrimaryButton label="Refazer o quiz" variant="ghost" onPress={() => router.replace('/quiz')} />
        </View>
      </ScrollView>
      <AdBanner />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md },
  title: { color: colors.primary, fontSize: 32, fontWeight: '800' },
  subtitle: { color: colors.textMuted, fontSize: 16, marginBottom: spacing.sm },
  actions: { marginTop: spacing.md, gap: spacing.sm },
});
