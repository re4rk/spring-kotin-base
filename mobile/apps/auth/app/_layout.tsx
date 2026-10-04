import { Stack } from 'expo-router';

import { AppShellRootLayout } from '@base/app-shell';

export { ErrorBoundary } from 'expo-router';

/** 로그인 · 회원가입 전용 앱 */
export default function RootLayout() {
  return (
    <AppShellRootLayout
      storageKeyPrefix="@base/auth/"
      spaceMonoFontModule={require('../assets/fonts/SpaceMono-Regular.ttf')}>
      <Stack screenOptions={{ presentation: 'modal' }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ title: '로그인' }} />
        <Stack.Screen name="signup" options={{ title: '회원가입' }} />
      </Stack>
    </AppShellRootLayout>
  );
}
