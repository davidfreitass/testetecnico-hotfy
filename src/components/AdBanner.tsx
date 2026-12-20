import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';

import { env } from '@/config/env';
import { trackAdRevenue } from '@/services/analytics';

// Banner das telas de lista. Se o anúncio falhar, o espaço some e o app segue normal.
export function AdBanner() {
  const [failed, setFailed] = useState(false);

  if (env.admobBannerId === null || failed) return null;

  return (
    <View style={styles.container}>
      <BannerAd
        unitId={env.admobBannerId}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        onAdLoaded={() => console.log('[ads] banner carregou')}
        onPaid={(event) =>
          trackAdRevenue({
            format: 'banner',
            adUnitId: env.admobBannerId,
            value: event.value,
            currency: event.currency,
            precision: String(event.precision),
            valueMicros: event.valueMicros,
          })
        }
        onAdFailedToLoad={(error) => {
          console.warn('[ads] banner falhou:', error.code, error.message);
          setFailed(true);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center' },
});
