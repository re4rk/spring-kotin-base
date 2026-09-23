import { Stack } from 'expo-router';
import { ProfileExampleScreen } from '@base/mobile-dev-app';

export default function ExampleProfileRoute() {
  return (
    <>
      <Stack.Screen options={{ title: '예시 · 프로필' }} />
      <ProfileExampleScreen />
    </>
  );
}
