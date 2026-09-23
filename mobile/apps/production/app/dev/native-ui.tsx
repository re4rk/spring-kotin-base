import { Stack } from 'expo-router';
import { NativeUiDemoScreen } from '@base/mobile-dev-app';

export default function DevNativeUiRoute() {
  return (
    <>
      <Stack.Screen options={{ title: '네이티브 UI' }} />
      <NativeUiDemoScreen />
    </>
  );
}
