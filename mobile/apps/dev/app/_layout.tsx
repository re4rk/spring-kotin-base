import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { useColorScheme } from '@/components/useColorScheme';
import { DesignSystemProvider } from '@base/mobile-design-system';

export { ErrorBoundary } from 'expo-router';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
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

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();

  return (
    <DesignSystemProvider colorScheme={colorScheme === 'dark' ? 'dark' : 'light'}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="index" options={{ title: 'Developer' }} />
          <Stack.Screen name="liquid-glass" options={{ title: 'Liquid Glass', headerShown: false }} />
          <Stack.Screen name="feed" options={{ title: 'Feed', headerShown: false }} />
          <Stack.Screen name="settings" options={{ title: 'Settings Demo' }} />
          <Stack.Screen name="form" options={{ title: 'Form Demo' }} />
        </Stack>
      </ThemeProvider>
    </DesignSystemProvider>
  );
}
