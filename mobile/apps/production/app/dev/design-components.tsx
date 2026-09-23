import { Stack } from 'expo-router';
import { DesignComponentsDemoScreen } from '@base/mobile-dev-app';

export default function DevDesignComponentsRoute() {
  return (
    <>
      <Stack.Screen options={{ title: '디자인 컴포넌트' }} />
      <DesignComponentsDemoScreen />
    </>
  );
}
