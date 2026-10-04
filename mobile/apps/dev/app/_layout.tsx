import { Stack } from 'expo-router';

import { AppShellRootLayout } from '@base/app-shell';

export { ErrorBoundary } from 'expo-router';

export default function RootLayout() {
  return (
    <AppShellRootLayout
      storageKeyPrefix="@base/dev/"
      spaceMonoFontModule={require('../assets/fonts/SpaceMono-Regular.ttf')}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="design-components" options={{ title: '디자인 컴포넌트' }} />
        <Stack.Screen name="form" options={{ title: '폼 템플릿' }} />
        <Stack.Screen name="settings" options={{ title: '설정 템플릿' }} />
        <Stack.Screen name="menu" options={{ title: '메뉴 템플릿' }} />
        <Stack.Screen name="native-ui" options={{ title: '네이티브 UI' }} />
      </Stack>
    </AppShellRootLayout>
  );
}
