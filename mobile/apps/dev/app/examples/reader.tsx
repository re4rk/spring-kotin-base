import { Stack } from 'expo-router';
import { ReaderExampleScreen } from '@base/mobile-dev-app';

export default function ExampleReaderRoute() {
  return (
    <>
      <Stack.Screen options={{ title: '예시 · 독서' }} />
      <ReaderExampleScreen />
    </>
  );
}
