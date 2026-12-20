import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';

import { env } from '@/config/env';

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
