/**
 * Expo Prebuild (Continuous Native Generation - CNG) Configuration
 * Package ID: com.freelane.app
 *
 * Keep permissions strictly minimal per Privacy-by-Design Security Gate.
 * Native Kotlin modules (Foreground Service, Floating Overlay, Android Auto)
 * will be wired via Expo Config Plugins in Sprints 2 and 3.
 */

export interface ExpoAppConfig {
  expo: {
    name: string;
    slug: string;
    version: string;
    orientation: 'portrait' | 'default';
    userInterfaceStyle: 'automatic' | 'dark' | 'light';
    scheme: string;
    android: {
      package: string;
      versionCode: number;
      permissions: string[];
    };
    ios: {
      bundleIdentifier: string;
      supportsTablet: boolean;
    };
    extra: {
      timezone: string;
      termsVersion: string;
    };
  };
}

const config: ExpoAppConfig = {
  expo: {
    name: 'FreeLane',
    slug: 'freelane',
    version: '0.1.0',
    orientation: 'portrait',
    userInterfaceStyle: 'automatic',
    scheme: 'freelane',
    android: {
      package: 'com.freelane.app',
      versionCode: 1,
      permissions: [
        'ACCESS_COARSE_LOCATION',
        'ACCESS_FINE_LOCATION',
      ],
    },
    ios: {
      bundleIdentifier: 'com.freelane.app',
      supportsTablet: false,
    },
    extra: {
      timezone: 'Asia/Jerusalem',
      termsVersion: '1.0',
    },
  },
};

export default config;
