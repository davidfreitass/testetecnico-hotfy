import AsyncStorage from '@react-native-async-storage/async-storage';

import type { QuizAnswers } from '@/types';

// Nomes das "gavetas" onde guardamos os dados no aparelho.
const KEYS = {
  onboardingSeen: 'loadout:onboardingSeen',
  lastAnswers: 'loadout:lastAnswers',
  pushPromptSeen: 'loadout:pushPromptSeen',
} as const;

export async function hasSeenOnboarding(): Promise<boolean> {
  return (await AsyncStorage.getItem(KEYS.onboardingSeen)) === 'true';
}

export async function markOnboardingSeen(): Promise<void> {
  await AsyncStorage.setItem(KEYS.onboardingSeen, 'true');
}

export async function hasSeenPushPrompt(): Promise<boolean> {
  return (await AsyncStorage.getItem(KEYS.pushPromptSeen)) === 'true';
}

export async function markPushPromptSeen(): Promise<void> {
  await AsyncStorage.setItem(KEYS.pushPromptSeen, 'true');
}

// Guardamos as respostas (e não a lista pronta): é pouco dado e o resultado
// sempre é recalculado com o catálogo atual.
export async function saveLastAnswers(answers: QuizAnswers): Promise<void> {
  await AsyncStorage.setItem(KEYS.lastAnswers, JSON.stringify(answers));
}

export async function loadLastAnswers(): Promise<QuizAnswers | null> {
  const raw = await AsyncStorage.getItem(KEYS.lastAnswers);
  if (raw === null) return null;
  try {
    // JSON.parse devolve `any`; o `as` aqui é a única conversão, feita num ponto só.
    return JSON.parse(raw) as QuizAnswers;
  } catch {
    return null;
  }
}
