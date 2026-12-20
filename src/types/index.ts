// Tipos compartilhados do app. Ficam em um lugar só para quiz, dados e telas
// usarem a mesma definição (e o TypeScript avisar se algo não bate).

export type ItemKind = 'skin' | 'peripheral';

// Respostas possíveis de cada pergunta do quiz.
export type Interest = 'skins' | 'peripherals' | 'both';
export type PlayStyle = 'entry' | 'lurker' | 'awper' | 'igl';
export type Side = 'tr' | 'ct' | 'any';
export type Budget = 'low' | 'mid' | 'high';
export type Visual = 'flashy' | 'dark' | 'classic';
// O que a pessoa quer melhorar nos periféricos (é a categoria do item).
export type PeripheralCategory = 'Mouse' | 'Mousepad' | 'Teclado' | 'Headset';

// O perfil do usuário depois do quiz. As perguntas mudam conforme o interesse,
// então `side`, `visual` e `goal` só existem quando a pergunta foi feita.
export type QuizAnswers = {
  interest: Interest;
  style: PlayStyle;
  budget: Budget;
  side?: Side; // só no caminho das skins
  visual?: Visual; // skins e "os dois"
  goal?: PeripheralCategory; // periféricos e "os dois"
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
  imageUrl?: string; // foto do item (só as skins têm; carregada da internet)
  accentColor: string; // cor de destaque do card e fundo quando não há foto
  partner: string; // nome da loja parceira
  url: string; // link externo
};

// Item já pontuado para um perfil específico.
export type ScoredItem = {
  item: Item;
  score: number;
};

// O que o resto do app pode pedir ao módulo de anúncios.
export type AdsApi = {
  // Mostra o interstitial se a regra permitir; em qualquer caso chama `onDone`
  // depois (quando o anúncio fecha, falha ou nem chega a aparecer).
  showInterstitialIfAllowed: (onDone: () => void) => void;
  // Mostra o App Open na abertura do app, se já estiver carregado.
  showAppOpenOnLaunch: () => void;
  // true quando o App Open já carregou ou falhou, ou o tempo máximo de espera acabou.
  launchAdSettled: boolean;
};

// Eventos registrados no SDK da Hotfy (CDP). Os nomes ficam num lugar só.
export type AnalyticsEventName =
  | 'onboarding_started'
  | 'onboarding_completed'
  | 'quiz_answered'
  | 'result_shown'
  | 'external_link_clicked'
  | 'push_opened';

export type AnalyticsProps = Record<string, string | number | boolean>;

// Receita de uma impressão paga de anúncio (enviada ao CDP).
export type AdRevenue = {
  format: 'banner' | 'interstitial';
  adUnitId: string | null;
  value: number; // valor na moeda do anúncio
  currency: string;
  precision: string;
  valueMicros?: string | null; // valor exato em micros, quando o AdMob informa
};
