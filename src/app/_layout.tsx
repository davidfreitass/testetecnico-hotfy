import { Stack } from 'expo-router';

import { colors } from '@/constants/theme';

// Navegador principal: as telas empilham umas sobre as outras.
// Cada arquivo em src/app/ já é uma rota; aqui só ajustamos as opções.
export default function RootLayout() {
  return (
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
  );
}
