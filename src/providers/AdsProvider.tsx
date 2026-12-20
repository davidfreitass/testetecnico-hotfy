import mobileAds, { useAppOpenAd, useInterstitialAd } from 'react-native-google-mobile-ads';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';

import { env } from '@/config/env';
import { trackAdRevenue } from '@/services/analytics';
import {
  evaluateTransition,
  initialPolicyState,
  type InterstitialPolicyState,
} from '@/services/interstitialPolicy';
import type { AdsApi } from '@/types';

// Tempo máximo que a abertura espera o App Open carregar antes de seguir sem ele.
const LAUNCH_AD_TIMEOUT_MS = 4000;

const AdsContext = createContext<AdsApi | null>(null);

export function AdsProvider({ children }: { children: ReactNode }) {
  const [sdkReady, setSdkReady] = useState(false);
  const [timedOut, setTimedOut] = useState(false);

  // Inicia o SDK de anúncios uma vez. Se falhar, o app segue sem anúncios.
  useEffect(() => {
    console.log('[ads] ids:', env.admobAppOpenId, env.admobInterstitialId, env.admobBannerId);
    mobileAds()
      .initialize()
      .then((adapters) => {
        console.log('[ads] SDK iniciado,', adapters.length, 'adaptadores');
        setSdkReady(true);
      })
      .catch((error: unknown) => {
        console.warn('[ads] SDK falhou ao iniciar:', error);
        setTimedOut(true);
      });
    const timer = setTimeout(() => setTimedOut(true), LAUNCH_AD_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, []);

  // Usamos o hook simples (e não o "manager"): o manager mostraria um App Open sozinho a cada
  // volta do segundo plano. O PDF pede o App Open só na abertura do app, então quem manda mostrar
  // é o Splash, uma vez por abertura.
  const appOpen = useAppOpenAd({ adUnitId: env.admobAppOpenId, autoLoad: sdkReady });
  const interstitial = useInterstitialAd({ adUnitId: env.admobInterstitialId, autoLoad: sdkReady });

  useEffect(() => {
    console.log('[ads] app open:', appOpen.status, '| interstitial:', interstitial.status);
  }, [appOpen.status, interstitial.status]);

  // Cada impressão paga do interstitial vira um evento de receita no CDP da Hotfy.
  const { revenue } = interstitial;
  useEffect(() => {
    if (revenue === null) return;
    trackAdRevenue({
      format: 'interstitial',
      adUnitId: env.admobInterstitialId,
      value: revenue.value,
      currency: revenue.currency,
      precision: String(revenue.precision),
      valueMicros: revenue.valueMicros,
    });
  }, [revenue]);

  // Quando o interstitial fecha (ou dá erro ao mostrar), continua a navegação que estava esperando
  // e já carrega o próximo anúncio.
  const pendingDone = useRef<(() => void) | null>(null);
  const { status: interstitialStatus, load: loadInterstitial, show: showInterstitial } = interstitial;
  useEffect(() => {
    if (interstitialStatus === 'closed' || interstitialStatus === 'error') {
      const done = pendingDone.current;
      pendingDone.current = null;
      done?.();
      if (interstitialStatus === 'closed') loadInterstitial();
    }
  }, [interstitialStatus, loadInterstitial]);

  const policy = useRef<InterstitialPolicyState>(initialPolicyState);

  const showInterstitialIfAllowed = useCallback(
    (onDone: () => void) => {
      const previous = policy.current;
      const { show, next } = evaluateTransition(previous, Date.now());
      const canShow = show && interstitialStatus === 'loaded';
      // Só conta como "anúncio mostrado" se ele realmente foi mostrado.
      policy.current = canShow ? next : { ...next, lastShownAt: previous.lastShownAt };
      if (!canShow) {
        onDone();
        return;
      }
      pendingDone.current = onDone;
      showInterstitial();
    },
    [interstitialStatus, showInterstitial],
  );

  const launchAdSettled =
    timedOut || ['loaded', 'no-fill', 'error', 'showing', 'closed'].includes(appOpen.status);

  const { status: appOpenStatus, show: showAppOpen } = appOpen;
  const showAppOpenOnLaunch = useCallback(() => {
    if (appOpenStatus === 'loaded') showAppOpen();
  }, [appOpenStatus, showAppOpen]);

  const api = useMemo<AdsApi>(
    () => ({ showInterstitialIfAllowed, showAppOpenOnLaunch, launchAdSettled }),
    [showInterstitialIfAllowed, showAppOpenOnLaunch, launchAdSettled],
  );

  return <AdsContext.Provider value={api}>{children}</AdsContext.Provider>;
}

export function useAds(): AdsApi {
  const api = useContext(AdsContext);
  if (api === null) throw new Error('useAds precisa estar dentro do AdsProvider.');
  return api;
}
