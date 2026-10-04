import { Stack } from 'expo-router';
import { AppShellRootLayout } from '@base/app-shell';

export { ErrorBoundary } from 'expo-router';

export default function RootLayout() {
  return (
    <AppShellRootLayout
      storageKeyPrefix="@base/base/"
      spaceMonoFontModule={require('../assets/fonts/SpaceMono-Regular.ttf')}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ gestureEnabled: false }} />
        <Stack.Screen name="auth" options={{ gestureEnabled: true }} />
        <Stack.Screen name="chat" options={{ gestureEnabled: true }} />
        <Stack.Screen name="photos" options={{ gestureEnabled: true }} />
        <Stack.Screen name="memo" options={{ gestureEnabled: true }} />
        <Stack.Screen name="dev" options={{ gestureEnabled: true }} />
      </Stack>
    </AppShellRootLayout>
  );
}
