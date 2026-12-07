import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'lk.slvegiprice.app',
  appName: 'අද එළවළු මිල',
  webDir: 'dist',
  plugins: {
    SplashScreen: {
      launchAutoHide: false,
      backgroundColor: '#022c22',
      showSpinner: false,
    },
    StatusBar: {
      backgroundColor: '#022c22',
      style: 'DARK',
      overlaysWebView: false,
    },
  },
};

export default config;
