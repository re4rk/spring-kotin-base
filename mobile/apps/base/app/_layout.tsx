import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';

import {
  AppStoreProvider,
  useResolvedColorScheme,
  useSettingsStore,
} from '@base/store';
import { DesignSystemProvider } from '@base/design-system';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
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

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const colorScheme = useResolvedColorScheme();
  const settingsHydrated = useSettingsStore((s) => s.hasHydrated);

  if (!settingsHydrated) {
    return null;
  }

  return (
    <DesignSystemProvider colorScheme={colorScheme}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <AppStoreProvider authStorage={{ keyPrefix: '@base/base/' }}>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="login" options={{ title: '로그인', presentation: 'modal' }} />
            <Stack.Screen name="signup" options={{ title: '회원가입', presentation: 'modal' }} />
            <Stack.Screen
              name="memo"
              options={{
                title: '메모',
                headerBackTitle: '홈',
              }}
            />
            <Stack.Screen name="dev" options={{ headerShown: false }} />
          </Stack>
        </AppStoreProvider>
      </ThemeProvider>
    </DesignSystemProvider>
  );
}
