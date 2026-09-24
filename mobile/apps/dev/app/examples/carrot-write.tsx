import { Stack } from 'expo-router';
import { CarrotWriteExampleScreen } from '@base/dev-app';

export default function ExampleCarrotWriteRoute() {
  return (
    <>
      <Stack.Screen options={{ title: '예시 · 글쓰기' }} />
      <CarrotWriteExampleScreen />
    </>
  );
}
