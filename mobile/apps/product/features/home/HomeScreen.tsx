import { ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '@base/store';
import { Button, Stack, Text, useTheme } from '@base/design-system';
import { ListRow } from '@base/ui';

import { openAuthAppLogin } from '@/features/authLink';
import { openMemoApp } from '@/features/memoLink';

import { DEV_IN_PROGRESS_ITEMS } from './devInProgress';

export function HomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { session, isAuthenticated, isLoading } = useAuth();

  return (
    <ScrollView
      style={[styles.root, { backgroundColor: theme.colors.background.primary }]}
      contentContainerStyle={{
        paddingTop: insets.top + theme.spacing.x8,
        paddingBottom: insets.bottom + theme.spacing.x8,
        paddingHorizontal: theme.spacing.x6,
      }}
      keyboardShouldPersistTaps="handled">
      <Stack gap="x4">
        <Stack gap="x3">
          <Text variant="display" tone="primary">
            base
          </Text>
          <Text variant="body" tone="secondary">
            제품 앱 (`@base/product`) · shell `@base/app-shell`. 하단 탭 **채팅**에서 Gemini AI.
          </Text>
          {!isLoading && isAuthenticated && session ? (
            <Text variant="caption" tone="muted">
              로그인됨 · {session.name} ({session.email})
            </Text>
          ) : !isLoading ? (
            <Text variant="caption" tone="muted">
              임시 로그인은 설정 또는 아래 버튼에서
            </Text>
          ) : null}
        </Stack>

        {!isLoading && !isAuthenticated ? (
          <Button
            label="로그인"
            variant="primary"
            onPress={() => void openAuthAppLogin()}
          />
        ) : !isLoading ? (
          <Button
            label="설정으로"
            variant="secondary"
            onPress={() => router.push('/(tabs)/settings')}
          />
        ) : null}

        <View style={styles.devSection}>
          <Text variant="label" tone="secondary" style={{ marginBottom: theme.spacing.x2 }}>
            바로가기
          </Text>
          <View
            style={{
              borderRadius: theme.radius.lg,
              borderWidth: StyleSheet.hairlineWidth,
              borderColor: theme.colors.border.muted,
              backgroundColor: theme.colors.background.secondary,
              overflow: 'hidden',
            }}>
            {DEV_IN_PROGRESS_ITEMS.map((item, index) => (
              <ListRow
                key={item.id}
                title={item.title}
                subtitle={
                  item.status === 'dev' ? `DEV · ${item.description}` : item.description
                }
                showSeparator={index < DEV_IN_PROGRESS_ITEMS.length - 1}
                showChevron={Boolean(item.href) || item.id === 'memo'}
                onPress={
                  item.id === 'memo'
                    ? () => void openMemoApp()
                    : item.href
                      ? () => {
                          router.push(item.href!);
                        }
                      : undefined
                }
              />
            ))}
          </View>
          {__DEV__ ? (
            <Text variant="caption" tone="muted" style={{ marginTop: theme.spacing.x3 }}>
              __DEV__: Memo `yarn start:memo` · Auth `yarn start:auth` · Dev `yarn start:dev`
            </Text>
          ) : null}
        </View>
      </Stack>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  devSection: {
    marginTop: 8,
  },
});
