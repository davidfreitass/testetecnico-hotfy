import { router } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';

import { AdBanner } from '@/components/AdBanner';
import { ItemCard } from '@/components/ItemCard';
import { PrimaryButton } from '@/components/PrimaryButton';
import { PushPrompt } from '@/components/PushPrompt';
import { Screen } from '@/components/Screen';
import { colors, spacing } from '@/constants/theme';
import { useRecommendation } from '@/hooks/useRecommendation';
import { useAds } from '@/providers/AdsProvider';
import { trackEvent } from '@/services/analytics';

export default function ResultScreen() {
  const state = useRecommendation();
  const { showInterstitialIfAllowed } = useAds();
  const results = state.status === 'ready' ? state.results : null;

  // Registra o resultado exibido (uma vez por abertura da tela).
  useEffect(() => {
    if (results === null || results.length === 0) return;
    trackEvent('result_shown', { top_item: results[0].item.id, item_count: results.length });
  }, [results]);

  if (state.status === 'loading') {
    return (
      <Screen>
        <ActivityIndicator color={colors.primary} />
      </Screen>
    );
  }

  if (state.status === 'empty') {
    return (
      <Screen>
        <Text style={styles.title}>Você ainda não fez o quiz.</Text>
        <PrimaryButton label="Fazer o quiz" onPress={() => router.replace('/quiz')} />
      </Screen>
    );
  }

  return (
    <Screen>
      <FlatList
        data={state.results}
        keyExtractor={(entry) => entry.item.id}
        ListHeaderComponent={
          <View>
            <Text style={styles.title}>Seu loadout ideal</Text>
            <PushPrompt />
          </View>
        }
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item: entry, index }) => (
          <ItemCard
            item={entry.item}
            featured={index === 0}
            onPress={() =>
              showInterstitialIfAllowed(() =>
                router.push({ pathname: '/item/[id]', params: { id: entry.item.id } }),
              )
            }
          />
        )}
        ListFooterComponent={
          <View style={styles.footer}>
            <PrimaryButton label="Ir para a Home" onPress={() => router.replace('/home')} />
            <PrimaryButton label="Refazer o quiz" variant="ghost" onPress={() => router.replace('/quiz')} />
          </View>
        }
      />
      <AdBanner />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.text, fontSize: 28, fontWeight: '800', marginBottom: spacing.lg },
  separator: { height: spacing.md },
  footer: { marginTop: spacing.lg, gap: spacing.sm },
});
