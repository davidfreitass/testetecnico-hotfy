import { Stack } from 'expo-router';

import { colors } from '@/constants/theme';
import { AdsProvider } from '@/providers/AdsProvider';

// Navegador principal: as telas empilham umas sobre as outras.
// Cada arquivo em src/app/ já é uma rota; aqui só ajustamos as opções.
// O AdsProvider fica por fora para os anúncios valerem em todas as telas.
export default function RootLayout() {
  return (
    <AdsProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="item/[id]"
          options={{
            headerShown: true,
            title: 'Detalhes',
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
          }}
        />
      </Stack>
    </AdsProvider>
  );
}
