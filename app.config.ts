import type { ExpoConfig } from 'expo/config';

// Config dinâmica (no lugar do app.json): permite ler variáveis de ambiente.
// O ID do app no AdMob entra aqui porque é gravado no código nativo na hora do build.
const admobAndroidAppId = process.env.ADMOB_ANDROID_APP_ID;

// Só avisa (não interrompe): comandos como `eas init` leem esta config sem o .env local.
// No build do EAS o valor vem do eas.json; localmente, do .env (copie o .env.example).
if (admobAndroidAppId === undefined || admobAndroidAppId === '') {
  console.warn('Aviso: ADMOB_ANDROID_APP_ID não definido. Veja o .env.example.');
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
    // Config do Firebase (push). No build do EAS o caminho vem da variável GOOGLE_SERVICES_JSON;
    // localmente, é o arquivo na raiz do projeto (que não vai para o Git).
    googleServicesFile: process.env.GOOGLE_SERVICES_JSON ?? './google-services.json',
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
    'expo-notifications',
    // Sem minificação (R8) no release: com ela, o WorkManager/Room quebrava na abertura do app.
    [
      'expo-build-properties',
      { android: { enableMinifyInReleaseBuilds: false, enableShrinkResourcesInReleaseBuilds: false } },
    ],
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
  // Liga este código ao projeto na conta do Expo (EAS). Não é um segredo:
  // é o identificador público do projeto e costuma ir para o Git.
  extra: {
    eas: {
      projectId: '9f49f292-2b28-4fa2-b080-082717721898',
    },
  },
};

export default config;
