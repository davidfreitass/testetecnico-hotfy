import { router, Stack, usePathname } from 'expo-router';
import type { Href } from 'expo-router';
import { useEffect } from 'react';

import { DebugTools } from '@/components/DebugTools';
import { colors } from '@/constants/theme';
import { AdsProvider } from '@/providers/AdsProvider';
import { trackScreen } from '@/services/analytics';
import { attachPush, initHotfy } from '@/services/hotfy';

// Navegador principal: as telas empilham umas sobre as outras.
// Cada arquivo em src/app/ já é uma rota; aqui só ajustamos as opções.
// O AdsProvider fica por fora para os anúncios valerem em todas as telas.
export default function RootLayout() {
  const pathname = usePathname();

  // Inicia o SDK da Hotfy e liga a push (o SDK espera o init terminar sozinho).
  // O retorno do attachPush desliga os ouvintes quando o layout sai da tela.
  useEffect(() => {
    void initHotfy();
    return attachPush((path) => router.push(path as Href));
  }, []);

  // Evento "tela vista" a cada mudança de rota.
  useEffect(() => {
    trackScreen(pathname);
  }, [pathname]);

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
      <DebugTools />
    </AdsProvider>
  );
}
