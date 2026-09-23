import { Stack } from 'expo-router';
import { DevHubScreen } from '@base/mobile-dev-app';

export default function DevHubRoute() {
  return (
    <>
      <Stack.Screen options={{ title: 'Dev' }} />
      <DevHubScreen />
    </>
  );
}
