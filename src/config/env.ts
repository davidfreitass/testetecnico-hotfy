// Variáveis de ambiente lidas pelo app (veja .env.example).
// O Expo só troca `process.env.EXPO_PUBLIC_X` pelo valor se for escrito exatamente assim,
// por isso cada variável é lida por extenso e não dentro de um laço.

// Variável ausente ou vazia vira null. Sem ID, aquele anúncio simplesmente não aparece
// e o app continua funcionando.
function clean(value: string | undefined): string | null {
  return value === undefined || value === '' ? null : value;
}

export const env = {
  admobAppOpenId: clean(process.env.EXPO_PUBLIC_ADMOB_APP_OPEN_ID),
  admobInterstitialId: clean(process.env.EXPO_PUBLIC_ADMOB_INTERSTITIAL_ID),
  admobBannerId: clean(process.env.EXPO_PUBLIC_ADMOB_BANNER_ID),
  hotfyApiKey: clean(process.env.EXPO_PUBLIC_HOTFY_API_KEY),
  // O Debug Console só aparece quando esta variável é "true" (builds de teste/QA).
  debugConsole: process.env.EXPO_PUBLIC_DEBUG_CONSOLE === 'true',
} as const;
