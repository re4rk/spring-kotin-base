import { Stack } from 'expo-router';
import { NativeUiDemoScreen } from '@base/mobile-dev-app';

export default function NativeUiRoute() {
  return (
    <>
      <Stack.Screen options={{ title: '네이티브 UI' }} />
      <NativeUiDemoScreen />
    </>
  );
}
