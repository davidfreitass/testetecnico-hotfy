import type { QuizQuestion } from '@/types';

// As 5 perguntas do quiz, na ordem em que aparecem.
// O `id` de cada uma é o campo de QuizAnswers que ela preenche.
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'interest',
    title: 'O que você quer ver?',
    options: [
      { value: 'skins', label: 'Skins' },
      { value: 'peripherals', label: 'Periféricos' },
      { value: 'both', label: 'Os dois' },
    ],
  },
  {
    id: 'style',
    title: 'Qual é o seu estilo de jogo?',
    options: [
      { value: 'entry', label: 'Entry agressivo' },
      { value: 'lurker', label: 'Lurker calmo' },
      { value: 'awper', label: 'AWPer' },
      { value: 'igl', label: 'IGL ou suporte' },
    ],
  },
  {
    id: 'side',
    title: 'Qual lado você prefere?',
    options: [
      { value: 'tr', label: 'TR' },
      { value: 'ct', label: 'CT' },
      { value: 'any', label: 'Tanto faz' },
    ],
  },
  {
    id: 'budget',
    title: 'Quanto pretende gastar?',
    options: [
      { value: 'low', label: 'Até R$ 100' },
      { value: 'mid', label: 'R$ 100 a R$ 500' },
      { value: 'high', label: 'Acima de R$ 500' },
    ],
  },
  {
    id: 'visual',
    title: 'Qual visual combina com você?',
    options: [
      { value: 'flashy', label: 'Chamativo e colorido' },
      { value: 'dark', label: 'Escuro e discreto' },
      { value: 'classic', label: 'Clássico' },
    ],
  },
];
