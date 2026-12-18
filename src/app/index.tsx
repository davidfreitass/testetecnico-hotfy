import { Redirect } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';
import { useAds } from '@/providers/AdsProvider';
import { hasSeenOnboarding, loadLastAnswers } from '@/services/storage';

type Destination = '/onboarding' | '/quiz' | '/home';

// Splash: é a primeira rota. Enquanto lê o que está salvo no aparelho e espera o
// App Open carregar (com limite de tempo), mostra a abertura; depois segue para o lugar certo.
export default function Splash() {
  const { launchAdSettled, showAppOpenOnLaunch } = useAds();
  const [destination, setDestination] = useState<Destination | null>(null);
  const [ready, setReady] = useState(false);
  const adOffered = useRef(false);

  useEffect(() => {
    async function decide() {
      const [seen, answers] = await Promise.all([hasSeenOnboarding(), loadLastAnswers()]);
      if (!seen) setDestination('/onboarding');
      else if (answers === null) setDestination('/quiz');
      else setDestination('/home');
    }
    void decide();
  }, []);

  // Quando o destino está decidido e o anúncio terminou de carregar (ou falhou), oferece o
  // App Open uma única vez e libera a navegação.
  useEffect(() => {
    if (destination === null || !launchAdSettled || adOffered.current) return;
    adOffered.current = true;
    showAppOpenOnLaunch();
    setReady(true);
  }, [destination, launchAdSettled, showAppOpenOnLaunch]);

  if (ready && destination !== null) return <Redirect href={destination} />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Loadout</Text>
      <ActivityIndicator color={colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    backgroundColor: colors.background,
  },
  title: { color: colors.primary, fontSize: 40, fontWeight: '800' },
});
