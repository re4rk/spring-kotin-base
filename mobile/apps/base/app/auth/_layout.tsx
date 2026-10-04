import { Stack } from 'expo-router';

/** 목록에서 여는 Auth. 로그인 헤더의 뒤로가기로 목록에 돌아간다. */
export default function AuthLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="login" options={{ title: '로그인' }} />
      <Stack.Screen name="signup" options={{ title: '회원가입' }} />
    </Stack>
  );
}
