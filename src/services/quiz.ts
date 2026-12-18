import { QUIZ_QUESTIONS } from '@/data/quiz';
import type { QuizAnswers } from '@/types';

// Respostas enquanto o quiz ainda está em andamento (algumas podem faltar).
export type PartialAnswers = Partial<Record<keyof QuizAnswers, string>>;

// Confere se todas as perguntas foram respondidas com uma opção válida.
// Só então devolve QuizAnswers completo; se algo faltar, devolve null.
export function buildAnswers(partial: PartialAnswers): QuizAnswers | null {
  for (const question of QUIZ_QUESTIONS) {
    const value = partial[question.id];
    const isValid = question.options.some((option) => option.value === value);
    if (!isValid) return null;
  }
  // As checagens acima garantem que cada valor é uma opção permitida.
  return partial as QuizAnswers;
}
