import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';

import type { Item } from '@/types';

type Props = {
  item: Item;
  style?: StyleProp<ViewStyle>; // define o tamanho (largura/altura) de quem usa
};

// Foto do item. Sem foto (ou se ela não carregar), mostra um bloco com a cor do item.
export function ItemImage({ item, style }: Props) {
  const [failed, setFailed] = useState(false);
  const hasPhoto = item.imageUrl !== undefined && !failed;

  return (
    <View style={[styles.box, { backgroundColor: hasPhoto ? '#1F2330' : item.accentColor }, style]}>
      {hasPhoto && (
        <Image
          source={{ uri: item.imageUrl }}
          style={styles.image}
          contentFit="contain"
          transition={200}
          accessibilityLabel={item.name}
          onError={() => setFailed(true)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  image: { width: '100%', height: '100%' },
});
