import { DebugConsole } from '@hotfyllc/debug-console-rn';
import type { DebugAction } from '@hotfyllc/debug-console-rn';
import { Hotfy } from '@hotfyllc/sdk';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { env } from '@/config/env';

// Botões extras do Debug Console, úteis para conferir o SDK no aparelho.
const actions: DebugAction[] = [
  {
    label: 'Hotfy: IDs',
    revealLogs: true,
    onPress: () => {
      console.info('[debug] anonymousId:', Hotfy.getAnonymousId());
      console.info('[debug] userId:', Hotfy.getUserId() ?? '(nenhum)');
    },
  },
  {
    label: 'Push: status',
    revealLogs: true,
    onPress: () => {
      console.info('[debug] push:', JSON.stringify(Hotfy.getPushTokenStatus()));
    },
  },
  {
    label: 'Limpar dados',
    revealLogs: true,
    onPress: async () => {
      await AsyncStorage.clear();
      console.warn('[debug] dados locais apagados. Feche e abra o app.');
    },
  },
];

// O console flutuante só aparece quando EXPO_PUBLIC_DEBUG_CONSOLE=true (builds de teste).
export function DebugTools() {
  if (!env.debugConsole) return null;
  return <DebugConsole actions={actions} />;
}
