import { Hotfy } from '@hotfyllc/sdk';
import type { NotificationResponseLike, PushNotificationsModule, PushRoutes } from '@hotfyllc/sdk';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';

import { env } from '@/config/env';
import { ITEMS } from '@/data/items';
import { markAnalyticsReady, trackEvent } from '@/services/analytics';

// Mapa "tela cadastrada no Console da Hotfy" -> rota do app.
// A campanha de push manda `target_screen: item_detail` e `item_id`; só abrimos se o item existe.
const PUSH_ROUTES: PushRoutes = {
  item_detail: (params) => {
    const id = params.item_id;
    return id !== undefined && ITEMS.some((item) => item.id === id) ? `/item/${id}` : null;
  },
};

// O SDK espera um módulo de notificações "genérico". Este adaptador liga o expo-notifications
// a ele, ajustando só o que difere (o `data` da notificação é opcional no Expo).
function toResponseLike(response: Notifications.NotificationResponse): NotificationResponseLike {
  return {
    notification: {
      request: {
        identifier: response.notification.request.identifier,
        content: { data: response.notification.request.content.data ?? {} },
      },
    },
  };
}

const notificationsAdapter: PushNotificationsModule = {
  getDevicePushTokenAsync: async () => {
    const token = await Notifications.getDevicePushTokenAsync();
    return { type: token.type, data: typeof token.data === 'string' ? token.data : '' };
  },
  addNotificationResponseReceivedListener: (listener) =>
    Notifications.addNotificationResponseReceivedListener((response) =>
      listener(toResponseLike(response)),
    ),
  getLastNotificationResponseAsync: async () => {
    const response = await Notifications.getLastNotificationResponseAsync();
    return response === null ? null : toResponseLike(response);
  },
  getPermissionsAsync: () => Notifications.getPermissionsAsync(),
  requestPermissionsAsync: () => Notifications.requestPermissionsAsync(),
  setNotificationHandler: (handler) =>
    Notifications.setNotificationHandler(handler as Notifications.NotificationHandler),
};

// Inicia o SDK uma vez no boot. Anúncios do Console ficam desligados (`ads: false`):
// o app exibe os anúncios de teste do AdMob direto. O SDK cuida de eventos, receita e push.
export async function initHotfy(): Promise<void> {
  if (env.hotfyApiKey === null) {
    console.warn('[hotfy] EXPO_PUBLIC_HOTFY_API_KEY não definida: SDK desligado.');
    markAnalyticsReady();
    return;
  }
  try {
    await Hotfy.init({
      apiKey: env.hotfyApiKey,
      storage: AsyncStorage,
      ads: false,
      deviceToken: {},
    });
    console.log('[hotfy] SDK iniciado. anonymousId:', Hotfy.getAnonymousId());
  } catch (error: unknown) {
    console.warn('[hotfy] SDK falhou ao iniciar:', error);
  } finally {
    // Libera os eventos que estavam esperando (se o init falhou, cada envio apenas avisa).
    markAnalyticsReady();
  }
}

// Liga o tratamento de push: registra o token, rastreia aberturas e navega ao tocar.
// `coldStart: 'track'`: com o app fechado, quem navega é o Splash (depois do App Open).
export function attachPush(navigate: (path: string) => void): () => void {
  return Hotfy.attachPush({
    notifications: notificationsAdapter,
    navigate,
    routes: PUSH_ROUTES,
    coldStart: 'track',
    foreground: 'banner',
    onOpen: (data) => {
      trackEvent('push_opened', {
        campaign_id: data.campaignId ?? '',
        target_screen: data.targetScreen ?? '',
      });
    },
  });
}

// Destino da push que abriu o app com ele fechado (ou null se não veio de push).
export async function getLaunchPushPath(): Promise<string | null> {
  try {
    const destination = await Hotfy.getLaunchPushDestination();
    return destination === null ? null : destination.path;
  } catch (error: unknown) {
    console.warn('[hotfy] falhou ao ler push de abertura:', error);
    return null;
  }
}
