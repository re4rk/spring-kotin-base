import { Stack } from 'expo-router';

export default function MemoArchiveLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="memo" options={{ headerShown: false }} />
    </Stack>
  );
}
