import type { ExpoConfig } from 'expo/config';

// Config dinâmica (no lugar do app.json): permite ler variáveis de ambiente.
// O ID do app no AdMob entra aqui porque é gravado no código nativo na hora do build.
const admobAndroidAppId = process.env.ADMOB_ANDROID_APP_ID;

if (admobAndroidAppId === undefined || admobAndroidAppId === '') {
  throw new Error('Defina ADMOB_ANDROID_APP_ID no arquivo .env (copie o .env.example).');
}

const config: ExpoConfig = {
  name: 'Loadout',
  slug: 'loadout',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  scheme: 'loadout',
  userInterfaceStyle: 'dark',
  ios: {
    icon: './assets/expo.icon',
  },
  android: {
    package: 'com.hotfy.teste.david',
    adaptiveIcon: {
      backgroundColor: '#E6F4FE',
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
      monochromeImage: './assets/images/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
  },
  web: {
    output: 'server',
    favicon: './assets/images/favicon.png',
  },
  plugins: [
    'expo-router',
    [
      'expo-splash-screen',
      {
        backgroundColor: '#208AEF',
        image: './assets/images/splash-icon.png',
        imageWidth: 76,
      },
    ],
    ['react-native-google-mobile-ads', { androidAppId: admobAndroidAppId }],
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
};

export default config;
