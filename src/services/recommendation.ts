import { ITEMS } from '@/data/items';
import type { Budget, Item, QuizAnswers, ScoredItem, Side } from '@/types';

// Quantos pontos cada resposta pode render. Ficam nomeados aqui em cima
// para ajustar o peso de cada pergunta sem mexer na lógica.
const POINTS = {
  style: 3,
  side: 2,
  budgetExact: 3,
  budgetAdjacent: 1,
  visual: 2,
  // Categoria do periférico que a pessoa quer melhorar. Peso alto para ela vir primeiro;
  // em "os dois" o peso é menor para skins e periféricos aparecerem misturados.
  goal: 10,
  goalMixed: 4,
} as const;

const BUDGET_ORDER: Budget[] = ['low', 'mid', 'high'];

// Orçamento: ponto cheio se a faixa é a mesma, ponto parcial se é vizinha
// (ex.: quer "médio" e o item é "baixo"), zero se está longe.
function budgetPoints(wanted: Budget, itemBudget: Budget): number {
  const distance = Math.abs(
    BUDGET_ORDER.indexOf(wanted) - BUDGET_ORDER.indexOf(itemBudget),
  );
  if (distance === 0) return POINTS.budgetExact;
  if (distance === 1) return POINTS.budgetAdjacent;
  return 0;
}

// Lado: bate se o item é do lado escolhido. Item "any" (serve para os dois)
// e "Tanto faz" do usuário também contam como compatíveis.
function sideMatches(wanted: Side, itemSide: Item['side']): boolean {
  return wanted === 'any' || itemSide === 'any' || wanted === itemSide;
}

export function scoreItem(item: Item, answers: QuizAnswers): number {
  let score = 0;
  if (item.styles.includes(answers.style)) score += POINTS.style;
  // Lado, visual e objetivo só pontuam quando a pergunta foi feita no quiz.
  if (answers.side !== undefined && sideMatches(answers.side, item.side)) score += POINTS.side;
  score += budgetPoints(answers.budget, item.budget);
  if (answers.visual !== undefined && item.visual === answers.visual) score += POINTS.visual;
  if (item.kind === 'peripheral' && answers.goal !== undefined && item.category === answers.goal) {
    score += answers.interest === 'both' ? POINTS.goalMixed : POINTS.goal;
  }
  return score;
}

// 1) filtra pelo tipo que a pessoa quer ver; 2) pontua; 3) ordena do maior para o menor.
// O primeiro da lista é o item em destaque.
export function recommend(answers: QuizAnswers): ScoredItem[] {
  return ITEMS.filter(
    (item) =>
      answers.interest === 'both' ||
      (answers.interest === 'skins' ? item.kind === 'skin' : item.kind === 'peripheral'),
  )
    .map((item) => ({ item, score: scoreItem(item, answers) }))
    .sort((a, b) => b.score - a.score);
}
