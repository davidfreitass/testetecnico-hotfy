import { Hotfy } from '@hotfyllc/sdk';
import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';
import { Platform } from 'react-native';

export type PushPermission = 'granted' | 'denied' | 'undetermined';

export async function getPushPermission(): Promise<PushPermission> {
  const { status } = await Notifications.getPermissionsAsync();
  return status;
}

// Pede a permissão de notificação (se ainda não foi dada) e registra o token do aparelho
// no SDK da Hotfy. Só deve ser chamado depois que a pessoa aceita no nosso aviso.
export async function enablePush(): Promise<boolean> {
  if (Platform.OS === 'android') {
    // No Android 8+ toda notificação precisa de um canal.
    await Notifications.setNotificationChannelAsync('default', {
      name: 'Avisos do Loadout',
      importance: AndroidImportance.DEFAULT,
    });
  }

  let status = await getPushPermission();
  if (status !== 'granted') {
    status = (await Notifications.requestPermissionsAsync()).status;
  }
  if (status !== 'granted') return false;

  const token = await Notifications.getDevicePushTokenAsync();
  if (typeof token.data !== 'string') return false;
  Hotfy.setNativeToken(token.data, Platform.OS === 'ios' ? 'ios' : 'android');
  console.log('[push] token registrado no SDK Hotfy');
  return true;
}
