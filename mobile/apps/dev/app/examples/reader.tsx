import { Stack } from 'expo-router';
import { ReaderExampleScreen } from '@base/dev-app';

export default function ExampleReaderRoute() {
  return (
    <>
      <Stack.Screen options={{ title: '예시 · 독서' }} />
      <ReaderExampleScreen />
    </>
  );
}
