import { FIXED_QUESTIONS, GOAL_QUESTIONS, QUIZ_FLOWS } from '@/data/quiz';
import type { Interest, PlayStyle, QuizAnswers, QuizQuestion } from '@/types';

// Respostas enquanto o quiz ainda está em andamento (algumas podem faltar).
export type PartialAnswers = Partial<Record<keyof QuizAnswers, string>>;

function isOneOf<T extends string>(options: readonly T[], value: string | undefined): value is T {
  return options.some((option) => option === value);
}

const INTERESTS: Interest[] = ['skins', 'peripherals', 'both'];
const STYLES: PlayStyle[] = ['entry', 'lurker', 'awper', 'igl'];

// Perguntas do quiz na ordem certa para o que já foi respondido.
// Antes da pergunta 1 ser respondida ainda não sabemos o caminho: mostra o mais longo.
export function getFlow(partial: PartialAnswers): (keyof QuizAnswers)[] {
  return isOneOf(INTERESTS, partial.interest) ? QUIZ_FLOWS[partial.interest] : QUIZ_FLOWS.both;
}

// Devolve a pergunta de um passo. A do objetivo depende do estilo já escolhido.
export function getQuestion(id: keyof QuizAnswers, partial: PartialAnswers): QuizQuestion {
  if (id === 'goal') {
    const style = isOneOf(STYLES, partial.style) ? partial.style : 'entry';
    return GOAL_QUESTIONS[style];
  }
  return FIXED_QUESTIONS[id];
}

// Confere se todas as perguntas do caminho foram respondidas com uma opção válida.
// Só então devolve QuizAnswers; respostas de perguntas fora do caminho são descartadas.
export function buildAnswers(partial: PartialAnswers): QuizAnswers | null {
  const result: Partial<Record<keyof QuizAnswers, string>> = {};
  for (const id of getFlow(partial)) {
    const value = partial[id];
    const isValid = getQuestion(id, partial).options.some((option) => option.value === value);
    if (!isValid || value === undefined) return null;
    result[id] = value;
  }
  // As checagens acima garantem que cada valor é uma opção permitida.
  return result as QuizAnswers;
}
