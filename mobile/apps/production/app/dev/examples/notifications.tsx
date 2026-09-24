import { Stack } from 'expo-router';
import { NotificationsExampleScreen } from '@base/dev-app';

export default function DevExampleNotificationsRoute() {
  return (
    <>
      <Stack.Screen options={{ title: '예시 · 알림' }} />
      <NotificationsExampleScreen />
    </>
  );
}
