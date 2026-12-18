import type { ReactNode } from 'react';

import type { AdsApi } from '@/types';

// No navegador não há anúncios: o app só segue o fluxo normal.
const noAds: AdsApi = {
  showInterstitialIfAllowed: (onDone) => onDone(),
  showAppOpenOnLaunch: () => undefined,
  launchAdSettled: true,
};

export function AdsProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function useAds(): AdsApi {
  return noAds;
}
