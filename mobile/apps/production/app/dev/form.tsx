import { Stack } from 'expo-router';
import { FormDemoScreen } from '@base/mobile-dev-app';

export default function DevFormRoute() {
  return (
    <>
      <Stack.Screen options={{ title: '폼 템플릿' }} />
      <FormDemoScreen />
    </>
  );
}
