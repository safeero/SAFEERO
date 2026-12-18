import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.syria.app.ai',
  appName: 'استوديو الإبداع AI',
  webDir: 'dist',
  android: {
    allowMixedContent: true,
  },
};

export default config;
