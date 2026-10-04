import { Stack } from 'expo-router';
import { ProfileExampleScreen } from '@base/dev-app';

export default function DevExampleProfileRoute() {
  return (
    <>
      <Stack.Screen options={{ title: '예시 · 프로필' }} />
      <ProfileExampleScreen />
    </>
  );
}
