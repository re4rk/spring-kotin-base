import { Stack } from 'expo-router';

/** Photos 미니앱 네비게이터. 셸 NavigationContainer를 다시 만들지 않는다. */
export default function PhotosNavigator() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Photos' }} />
    </Stack>
  );
}
