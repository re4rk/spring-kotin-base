import { Stack } from 'expo-router';
import { MenuDemoScreen } from '@/features/dev';

export default function DevMenuRoute() {
  return (
    <>
      <Stack.Screen options={{ title: '메뉴 템플릿' }} />
      <MenuDemoScreen />
    </>
  );
}
