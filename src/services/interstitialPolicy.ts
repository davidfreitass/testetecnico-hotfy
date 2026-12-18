// Regra de quando mostrar o interstitial. Fica separada do componente para
// ser fácil de ler, ajustar e explicar: o PDF pede "sem aparecer em toda troca de tela".

// Mostra a cada 2 transições elegíveis (quiz → resultado, resultado → detalhe, home → detalhe)...
export const SHOW_EVERY_N_TRANSITIONS = 2;
// ...e nunca antes de 30 segundos desde o último anúncio em tela cheia.
export const MIN_INTERVAL_MS = 30_000;

export type InterstitialPolicyState = {
  transitions: number; // quantas transições já aconteceram
  lastShownAt: number; // momento (ms) do último interstitial; 0 = nunca
};

export const initialPolicyState: InterstitialPolicyState = { transitions: 0, lastShownAt: 0 };

// Registra uma nova transição e diz se, nesta, vale mostrar o anúncio.
export function evaluateTransition(
  state: InterstitialPolicyState,
  now: number,
): { show: boolean; next: InterstitialPolicyState } {
  const transitions = state.transitions + 1;
  const isNth = transitions % SHOW_EVERY_N_TRANSITIONS === 0;
  const enoughTime = now - state.lastShownAt >= MIN_INTERVAL_MS;
  const show = isNth && enoughTime;
  return {
    show,
    next: { transitions, lastShownAt: show ? now : state.lastShownAt },
  };
}
