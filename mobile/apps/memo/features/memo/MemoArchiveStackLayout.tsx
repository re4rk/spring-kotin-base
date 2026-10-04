import { Stack } from 'expo-router';

export function MemoArchiveStackLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="memo" options={{ headerShown: false }} />
    </Stack>
  );
}
