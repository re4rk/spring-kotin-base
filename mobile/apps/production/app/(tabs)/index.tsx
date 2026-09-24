import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '@base/mobile-store';
import { Button, Stack, Text, useTheme } from '@base/mobile-design-system';

export default function HomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { session, isAuthenticated, isLoading } = useAuth();

  return (
    <View
      style={[
        styles.root,
        {
          backgroundColor: theme.colors.background.primary,
          paddingTop: insets.top + theme.spacing.x8,
          paddingHorizontal: theme.spacing.x6,
        },
      ]}>
      <Stack gap="x4">
        <Stack gap="x3">
          <Text variant="display" tone="primary">
            base
          </Text>
          <Text variant="body" tone="secondary">
            프로덕션 Expo 앱 (`@base/mobile-app`)입니다.
          </Text>
          {!isLoading && isAuthenticated && session ? (
            <Text variant="caption" tone="muted">
              로그인됨 · {session.email}
            </Text>
          ) : !isLoading ? (
            <Text variant="caption" tone="muted">
              임시 로그인은 설정 또는 아래 버튼에서
            </Text>
          ) : null}
        </Stack>

        {!isLoading && !isAuthenticated ? (
          <Button label="로그인" variant="primary" onPress={() => router.push('/login')} />
        ) : !isLoading ? (
          <Button
            label="설정으로"
            variant="secondary"
            onPress={() => router.push('/(tabs)/settings')}
          />
        ) : null}

        <Text variant="caption" tone="muted">
          __DEV__: 설정 → 컴포넌트 · 템플릿
        </Text>
      </Stack>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
