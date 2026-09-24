import { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, Stack, Text, useTheme } from '@base/mobile-design-system';

import { readAuthSession, type AuthSession } from '@/lib/authSession';

export default function HomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [session, setSession] = useState<AuthSession | null>(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      void readAuthSession().then((value) => {
        if (active) {
          setSession(value);
        }
      });
      return () => {
        active = false;
      };
    }, []),
  );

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
          {session ? (
            <Text variant="caption" tone="muted">
              로그인됨 · {session.email}
            </Text>
          ) : (
            <Text variant="caption" tone="muted">
              임시 로그인은 설정 또는 아래 버튼에서
            </Text>
          )}
        </Stack>

        {!session ? (
          <Button label="로그인" variant="primary" onPress={() => router.push('/login')} />
        ) : (
          <Button
            label="설정으로"
            variant="secondary"
            onPress={() => router.push('/(tabs)/settings')}
          />
        )}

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
