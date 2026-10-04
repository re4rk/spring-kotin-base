import { Stack } from 'expo-router';
import { SettingsDemoScreen } from '@base/dev-app';

export default function DevSettingsRoute() {
  return (
    <>
      <Stack.Screen options={{ title: '설정 템플릿' }} />
      <SettingsDemoScreen />
    </>
  );
}
