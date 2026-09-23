import { Stack } from 'expo-router';
import { CarrotWriteExampleScreen } from '@base/mobile-dev-app';

export default function DevExampleCarrotWriteRoute() {
  return (
    <>
      <Stack.Screen options={{ title: '예시 · 글쓰기' }} />
      <CarrotWriteExampleScreen />
    </>
  );
}
