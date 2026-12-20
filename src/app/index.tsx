import { router } from 'expo-router';
import type { Href } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';
import { useAds } from '@/providers/AdsProvider';
import { getLaunchPushPath } from '@/services/hotfy';
import { hasSeenOnboarding, loadLastAnswers } from '@/services/storage';

// Tempo mínimo que a logo fica na tela antes de abrir anúncio ou navegar.
const MIN_SPLASH_MS = 1500;

type Destination = '/onboarding' | '/quiz' | '/home';

// Splash: é a primeira rota. Enquanto lê o que está salvo no aparelho e espera o
// App Open carregar (com limite de tempo), mostra a abertura; depois segue para o lugar certo.
// Se o app foi aberto ao tocar numa push, abre também a tela do item indicado.
export default function Splash() {
  const { launchAdSettled, showAppOpenOnLaunch } = useAds();
  const [destination, setDestination] = useState<Destination | null>(null);
  const [minTimePassed, setMinTimePassed] = useState(false);
  const started = useRef(false);

  // A logo fica visível por pelo menos 1,5 s antes de qualquer anúncio abrir.
  useEffect(() => {
    const timer = setTimeout(() => setMinTimePassed(true), MIN_SPLASH_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    async function decide() {
      const [seen, answers] = await Promise.all([hasSeenOnboarding(), loadLastAnswers()]);
      if (!seen) setDestination('/onboarding');
      else if (answers === null) setDestination('/quiz');
      else setDestination('/home');
    }
    void decide();
  }, []);

  // Quando o destino está decidido e o anúncio terminou de carregar (ou falhou): oferece o
  // App Open uma única vez e segue a navegação.
  useEffect(() => {
    if (destination === null || !launchAdSettled || !minTimePassed || started.current) return;
    started.current = true;
    showAppOpenOnLaunch();

    async function leave(target: Destination) {
      const pushPath = await getLaunchPushPath();
      router.replace(target);
      // Só empilha o item da push para quem já fez o quiz (a Home fica por baixo).
      if (pushPath !== null && target === '/home') router.push(pushPath as Href);
    }
    void leave(destination);
  }, [destination, launchAdSettled, minTimePassed, showAppOpenOnLaunch]);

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
