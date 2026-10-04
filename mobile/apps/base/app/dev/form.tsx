import { Stack } from 'expo-router';
import { FormDemoScreen } from '@/features/dev';

export default function DevFormRoute() {
  return (
    <>
      <Stack.Screen options={{ title: '폼 템플릿' }} />
      <FormDemoScreen />
    </>
  );
}
