import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '@/components/PrimaryButton';
import { Screen } from '@/components/Screen';
import { colors, spacing } from '@/constants/theme';
import { loadLastAnswers } from '@/services/storage';

// Home: a cara do app. Quem já fez o quiz segue para a tela com o último resultado
// (usar o resultado anterior ou refazer); quem nunca fez vai direto ao quiz.
export default function HomeScreen() {
  async function start() {
    const answers = await loadLastAnswers();
    router.push(answers === null ? '/quiz' : '/previous');
  }

  return (
    <Screen>
      <View style={styles.center}>
        <Text style={styles.logo}>Loadout</Text>
        <Text style={styles.tagline}>Skins e periféricos de CS do jeito que combina com você.</Text>
      </View>
      <PrimaryButton label="Responder quiz" onPress={() => void start()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md },
  logo: { color: colors.primary, fontSize: 56, fontWeight: '800' },
  tagline: { color: colors.textMuted, fontSize: 16, textAlign: 'center', paddingHorizontal: spacing.lg },
});
