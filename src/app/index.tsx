import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';
import { hasSeenOnboarding, loadLastAnswers } from '@/services/storage';

type Destination = '/onboarding' | '/quiz' | '/home';

// Splash: é a primeira rota. Enquanto lê o que está salvo no aparelho,
// mostra a abertura; depois redireciona para o lugar certo.
export default function Splash() {
  const [destination, setDestination] = useState<Destination | null>(null);

  useEffect(() => {
    async function decide() {
      const [seen, answers] = await Promise.all([hasSeenOnboarding(), loadLastAnswers()]);
      if (!seen) setDestination('/onboarding');
      else if (answers === null) setDestination('/quiz');
      else setDestination('/home');
    }
    void decide();
  }, []);

  if (destination !== null) return <Redirect href={destination} />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Loadout</Text>
      <ActivityIndicator />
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
