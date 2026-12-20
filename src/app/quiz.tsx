import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { OptionButton } from '@/components/OptionButton';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ProgressBar } from '@/components/ProgressBar';
import { Screen } from '@/components/Screen';
import { colors, spacing } from '@/constants/theme';
import { buildAnswers, getFlow, getQuestion, type PartialAnswers } from '@/services/quiz';
import { useAds } from '@/providers/AdsProvider';
import { trackEvent } from '@/services/analytics';
import { saveLastAnswers } from '@/services/storage';

export default function QuizScreen() {
  const { showInterstitialIfAllowed } = useAds();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<PartialAnswers>({});

  // O caminho do quiz muda conforme o que a pessoa quer ver (skins, periféricos ou os dois).
  const flow = getFlow(answers);
  const question = getQuestion(flow[step], answers);
  const isLast = step === flow.length - 1;

  async function choose(value: string) {
    trackEvent('quiz_answered', { question: question.id, answer: value, step: step + 1 });
    const updated = { ...answers, [question.id]: value };
    setAnswers(updated);

    if (!isLast) {
      setStep(step + 1);
      return;
    }
    const complete = buildAnswers(updated);
    if (complete === null) return;
    await saveLastAnswers(complete);
    showInterstitialIfAllowed(() => router.replace('/result'));
  }

  return (
    <Screen>
      <View style={styles.header}>
        <View style={styles.backSlot}>
          {step > 0 && (
            <PrimaryButton label="Voltar" variant="ghost" onPress={() => setStep(step - 1)} />
          )}
        </View>
        <Text style={styles.counter}>
          {step + 1} de {flow.length}
        </Text>
      </View>

      <ProgressBar current={step + 1} total={flow.length} />

      <Text style={styles.title}>{question.title}</Text>

      <View style={styles.options}>
        {question.options.map((option) => (
          <OptionButton
            key={option.value}
            label={option.label}
            selected={answers[question.id] === option.value}
            onPress={() => void choose(option.value)}
          />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  backSlot: { minHeight: 52, justifyContent: 'center' },
  counter: { color: colors.textMuted, fontSize: 14, fontWeight: '600' },
  title: { color: colors.text, fontSize: 28, fontWeight: '800', marginVertical: spacing.lg },
  options: { gap: spacing.md },
});
