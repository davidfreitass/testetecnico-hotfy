import type { Interest, PlayStyle, QuizAnswers, QuizQuestion } from '@/types';

// Perguntas que não dependem de resposta anterior (exceto a do objetivo, abaixo).
export const FIXED_QUESTIONS: Record<Exclude<keyof QuizAnswers, 'goal'>, QuizQuestion> = {
  interest: {
    id: 'interest',
    title: 'O que você quer ver?',
    options: [
      { value: 'skins', label: 'Skins' },
      { value: 'peripherals', label: 'Periféricos' },
      { value: 'both', label: 'Os dois' },
    ],
  },
  style: {
    id: 'style',
    title: 'Qual é o seu estilo de jogo?',
    options: [
      { value: 'entry', label: 'Entry agressivo' },
      { value: 'lurker', label: 'Lurker calmo' },
      { value: 'awper', label: 'AWPer' },
      { value: 'igl', label: 'IGL ou suporte' },
    ],
  },
  side: {
    id: 'side',
    title: 'Qual lado você prefere?',
    options: [
      { value: 'tr', label: 'TR' },
      { value: 'ct', label: 'CT' },
      { value: 'any', label: 'Tanto faz' },
    ],
  },
  budget: {
    id: 'budget',
    title: 'Quanto pretende gastar?',
    options: [
      { value: 'low', label: 'Até R$ 100' },
      { value: 'mid', label: 'R$ 100 a R$ 500' },
      { value: 'high', label: 'Acima de R$ 500' },
    ],
  },
  visual: {
    id: 'visual',
    title: 'Qual visual combina com você?',
    options: [
      { value: 'flashy', label: 'Chamativo e colorido' },
      { value: 'dark', label: 'Escuro e discreto' },
      { value: 'classic', label: 'Clássico' },
    ],
  },
};

// A pergunta do objetivo muda conforme o estilo de jogo. O valor de cada
// opção é a categoria do periférico que ela leva a recomendar.
export const GOAL_QUESTIONS: Record<PlayStyle, QuizQuestion> = {
  entry: {
    id: 'goal',
    title: 'Quer atirar mais rápido?',
    options: [
      { value: 'Mouse', label: 'Sim, quero um mouse melhor' },
      { value: 'Teclado', label: 'Quero reagir mais rápido no teclado' },
    ],
  },
  lurker: {
    id: 'goal',
    title: 'Quer ouvir melhor os passos?',
    options: [
      { value: 'Headset', label: 'Sim, quero um headset melhor' },
      { value: 'Teclado', label: 'Quero mais controle de movimento' },
    ],
  },
  awper: {
    id: 'goal',
    title: 'Quer mais precisão na mira?',
    options: [
      { value: 'Mouse', label: 'Sim, quero um mouse melhor' },
      { value: 'Mousepad', label: 'Quero mais controle e deslize' },
    ],
  },
  igl: {
    id: 'goal',
    title: 'Quer se comunicar melhor com o time?',
    options: [
      { value: 'Headset', label: 'Sim, quero um headset melhor' },
      { value: 'Teclado', label: 'Quero mais conforto em partidas longas' },
    ],
  },
};

// Quais perguntas (e em que ordem) cada interesse percorre.
export const QUIZ_FLOWS: Record<Interest, (keyof QuizAnswers)[]> = {
  skins: ['interest', 'style', 'side', 'budget', 'visual'],
  peripherals: ['interest', 'style', 'goal', 'budget', 'visual'],
  both: ['interest', 'style', 'goal', 'budget', 'visual'],
};
