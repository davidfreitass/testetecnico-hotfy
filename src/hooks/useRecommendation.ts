import { useEffect, useState } from 'react';

import { recommend } from '@/services/recommendation';
import { loadLastAnswers } from '@/services/storage';
import type { ScoredItem } from '@/types';

type State =
  | { status: 'loading' }
  | { status: 'empty' } // ainda não fez o quiz
  | { status: 'ready'; results: ScoredItem[] };

// Lê as últimas respostas salvas e calcula a lista recomendada.
// Usado pelas telas de Resultado e Home (lógica escrita uma vez só).
export function useRecommendation(): State {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    async function load() {
      const answers = await loadLastAnswers();
      if (answers === null) setState({ status: 'empty' });
      else setState({ status: 'ready', results: recommend(answers) });
    }
    void load();
  }, []);

  return state;
}
