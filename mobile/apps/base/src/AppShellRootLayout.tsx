import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, type ReactNode } from 'react';
import 'react-native-reanimated';

import {
  AppStoreProvider,
  useResolvedColorScheme,
  useSettingsStore,
} from '@base/store';
import { DesignSystemProvider } from '@base/design-system';

export { ErrorBoundary } from 'expo-router';

SplashScreen.preventAutoHideAsync();

export type AppShellRootLayoutProps = {
  /** AsyncStorage / persist key prefix (앱별로 분리) */
  storageKeyPrefix: string;
  /** `require('../assets/fonts/SpaceMono-Regular.ttf')` */
  spaceMonoFontModule: number;
  children: ReactNode;
};

export default function AppShellRootLayout({
  storageKeyPrefix,
  spaceMonoFontModule,
  children,
}: AppShellRootLayoutProps) {
  const [loaded, error] = useFonts({
    SpaceMono: spaceMonoFontModule,
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <AppShellRootLayoutNav storageKeyPrefix={storageKeyPrefix}>{children}</AppShellRootLayoutNav>
  );
}

function AppShellRootLayoutNav({
  storageKeyPrefix,
  children,
}: {
  storageKeyPrefix: string;
  children: ReactNode;
}) {
  const colorScheme = useResolvedColorScheme();
  const settingsHydrated = useSettingsStore((s) => s.hasHydrated);

  if (!settingsHydrated) {
    return null;
  }

  return (
    <DesignSystemProvider colorScheme={colorScheme}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <AppStoreProvider authStorage={{ keyPrefix: storageKeyPrefix }}>{children}</AppStoreProvider>
      </ThemeProvider>
    </DesignSystemProvider>
  );
}
