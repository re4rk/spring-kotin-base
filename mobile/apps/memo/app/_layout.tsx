import { AppShellRootLayout } from '@base/app-shell';

import { MemoNativeTabsLayout } from '@/features/memo';

export { ErrorBoundary } from 'expo-router';

export default function RootLayout() {
  return (
    <AppShellRootLayout
      storageKeyPrefix="@base/memo/"
      spaceMonoFontModule={require('../assets/fonts/SpaceMono-Regular.ttf')}>
      <MemoNativeTabsLayout />
    </AppShellRootLayout>
  );
}
