import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '@/components/PrimaryButton';
import { Screen } from '@/components/Screen';
import { colors, spacing } from '@/constants/theme';
import { ONBOARDING_SLIDES } from '@/data/onboarding';
import { markOnboardingSeen } from '@/services/storage';

export default function OnboardingScreen() {
  const [index, setIndex] = useState(0);
  const slide = ONBOARDING_SLIDES[index];
  const isLast = index === ONBOARDING_SLIDES.length - 1;

  // Terminar (ou pular) grava que o onboarding foi visto e segue para o quiz.
  async function finish() {
    await markOnboardingSeen();
    router.replace('/quiz');
  }

  function next() {
    if (isLast) void finish();
    else setIndex(index + 1);
  }

  return (
    <Screen>
      <View style={styles.skipRow}>
        {!isLast && <PrimaryButton label="Pular" variant="ghost" onPress={() => void finish()} />}
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.text}>{slide.text}</Text>
      </View>

      <View style={styles.dots}>
        {ONBOARDING_SLIDES.map((_, i) => (
          <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
        ))}
      </View>

      <PrimaryButton label={isLast ? 'Começar' : 'Próximo'} onPress={next} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  skipRow: { alignItems: 'flex-end', minHeight: 56 },
  body: { flex: 1, justifyContent: 'center', gap: spacing.md },
  title: { color: colors.text, fontSize: 32, fontWeight: '800' },
  text: { color: colors.textMuted, fontSize: 18, lineHeight: 26 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: spacing.sm, marginBottom: spacing.lg },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.border },
  dotActive: { width: 24, backgroundColor: colors.primary },
});
