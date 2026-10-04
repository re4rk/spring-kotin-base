import { Stack } from 'expo-router';
import { ProfileExampleScreen } from '@/features/dev';

export default function DevExampleProfileRoute() {
  return (
    <>
      <Stack.Screen options={{ title: '예시 · 프로필' }} />
      <ProfileExampleScreen />
    </>
  );
}
