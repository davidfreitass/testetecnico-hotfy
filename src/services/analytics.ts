import { Hotfy } from "@hotfyllc/sdk";

import type { AdRevenue, AnalyticsEventName, AnalyticsProps } from "@/types";

// Camada fina sobre o SDK da Hotfy: o resto do app só chama estas funções.
// Eventos nunca podem derrubar o app, por isso tudo é protegido com try/catch.

// O SDK leva um instante para iniciar. Tudo que for enviado antes disso espera aqui,
// em vez de falhar com "SDK not initialized".
let markReady: () => void = () => undefined;
const ready = new Promise<void>((resolve) => {
  markReady = resolve;
});

// Chamado pelo initHotfy quando o SDK terminou de iniciar (ou falhou: aí os envios só avisam).
export function markAnalyticsReady(): void {
  markReady();
}

export function trackEvent(
  name: AnalyticsEventName,
  props?: AnalyticsProps,
): void {
  console.log("[analytics] evento:", name, props ?? "");
  void ready.then(() => {
    try {
      Hotfy.track(name, props);
    } catch (error: unknown) {
      console.warn("[analytics] falhou ao enviar", name, error);
    }
  });
}

export function trackScreen(name: string): void {
  console.log("[analytics] tela:", name);
  void ready.then(() => {
    try {
      Hotfy.screen(name);
    } catch (error: unknown) {
      console.warn("[analytics] falhou ao enviar tela", name, error);
    }
  });
}

// Receita de anúncio (ILAR): o CDP espera o valor em micros (valor x 1.000.000).
export function trackAdRevenue(revenue: AdRevenue): void {
  const micros =
    revenue.valueMicros !== undefined && revenue.valueMicros !== null
      ? Number(revenue.valueMicros)
      : Math.round(revenue.value * 1_000_000);
  console.log("[analytics] receita:", revenue.format, micros, revenue.currency);
  void ready.then(() => {
    try {
      Hotfy.trackAdImpression({
        revenueMicros: micros,
        currency: revenue.currency,
        precision: revenue.precision,
        adUnitId: revenue.adUnitId ?? undefined,
        adSource: "AdMob",
        adFormat: revenue.format,
      });
    } catch (error: unknown) {
      console.warn("[analytics] falhou ao enviar receita", error);
    }
  });
}
