import type { AdRevenue, AnalyticsEventName, AnalyticsProps } from '@/types';

// No navegador não há SDK da Hotfy: só registramos no console, para ver o fluxo.
export function trackEvent(name: AnalyticsEventName, props?: AnalyticsProps): void {
  console.log('[analytics] evento:', name, props ?? '');
}

export function trackScreen(name: string): void {
  console.log('[analytics] tela:', name);
}

export function trackAdRevenue(revenue: AdRevenue): void {
  console.log('[analytics] receita:', revenue);
}
