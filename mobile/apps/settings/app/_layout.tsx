import { Stack } from 'expo-router';
import { AppShellRootLayout } from '@base/app-shell';

export { ErrorBoundary } from 'expo-router';

export default function RootLayout() {
  return (
    <AppShellRootLayout
      storageKeyPrefix="@base/settings/"
      spaceMonoFontModule={require('../assets/fonts/SpaceMono-Regular.ttf')}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false, title: '설정' }} />
      </Stack>
    </AppShellRootLayout>
  );
}
