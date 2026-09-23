import { Stack } from 'expo-router';
import { QuickActionsExampleScreen } from '@base/mobile-dev-app';

export default function ExampleQuickActionsRoute() {
  return (
    <>
      <Stack.Screen options={{ title: '예시 · 빠른 작업' }} />
      <QuickActionsExampleScreen />
    </>
  );
}
