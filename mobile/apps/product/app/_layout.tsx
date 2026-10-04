import { Stack } from 'expo-router';

import { AppShellRootLayout } from '@base/app-shell';

export { ErrorBoundary } from 'expo-router';

export default function RootLayout() {
  return (
    <AppShellRootLayout
      storageKeyPrefix="@base/product/"
      spaceMonoFontModule={require('../assets/fonts/SpaceMono-Regular.ttf')}>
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
      </Stack>
    </AppShellRootLayout>
  );
}
