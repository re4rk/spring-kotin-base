import { Stack } from 'expo-router';
import { SettingsDemoScreen } from '@/features/dev';

export default function DevSettingsRoute() {
  return (
    <>
      <Stack.Screen options={{ title: '설정 템플릿' }} />
      <SettingsDemoScreen />
    </>
  );
}
