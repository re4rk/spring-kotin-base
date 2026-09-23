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
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="design-components" options={{ title: '디자인 컴포넌트' }} />
          <Stack.Screen name="form" options={{ title: '폼 템플릿' }} />
          <Stack.Screen name="settings" options={{ title: '설정 템플릿' }} />
          <Stack.Screen name="menu" options={{ title: '메뉴 템플릿' }} />
          <Stack.Screen name="native-ui" options={{ title: '네이티브 UI' }} />
        </Stack>
      </ThemeProvider>
    </DesignSystemProvider>
  );
}
