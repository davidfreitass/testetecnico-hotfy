// Tipos compartilhados do app. Ficam em um lugar só para quiz, dados e telas
// usarem a mesma definição (e o TypeScript avisar se algo não bate).

export type ItemKind = 'skin' | 'peripheral';

// Respostas possíveis de cada pergunta do quiz.
export type Interest = 'skins' | 'peripherals' | 'both';
export type PlayStyle = 'entry' | 'lurker' | 'awper' | 'igl';
export type Side = 'tr' | 'ct' | 'any';
export type Budget = 'low' | 'mid' | 'high';
export type Visual = 'flashy' | 'dark' | 'classic';

// O perfil completo do usuário depois de responder as 5 perguntas.
export type QuizAnswers = {
  interest: Interest;
  style: PlayStyle;
  side: Side;
  budget: Budget;
  visual: Visual;
};

// Uma opção de resposta (o que aparece no botão e o valor que ela guarda).
export type QuizOption<V extends string> = {
  value: V;
  label: string;
};

// Cada pergunta sabe a qual campo de QuizAnswers ela responde.
export type QuizQuestion = {
  id: keyof QuizAnswers;
  title: string;
  options: QuizOption<string>[];
};

// Um item recomendável (skin ou periférico).
export type Item = {
  id: string;
  kind: ItemKind;
  name: string;
  category: string; // ex.: "Rifle", "Mouse", "Headset"
  description: string;
  priceLabel: string; // faixa em texto, sem preço exato (muda toda hora)
  budget: Budget;
  styles: PlayStyle[]; // para quais estilos de jogo combina
  side: Side; // 'any' = serve para os dois lados
  visual: Visual;
  accentColor: string; // cor usada no card (no lugar de imagem oficial)
  partner: string; // nome da loja parceira
  url: string; // link externo
};

// Item já pontuado para um perfil específico.
export type ScoredItem = {
  item: Item;
  score: number;
};
