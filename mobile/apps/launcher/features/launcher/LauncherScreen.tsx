import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '@base/store';
import { Button, Stack, Text, useTheme } from '@base/design-system';
import { ListRow } from '@base/ui';

import {
  openAuthApp,
  openChatApp,
  openDevApp,
  openMemoApp,
  openPhotosApp,
  openSettingsApp,
} from './appLinks';
import { LAUNCHER_APPS } from './apps';

const OPEN_BY_ID: Record<string, () => Promise<boolean>> = {
  auth: openAuthApp,
  memo: openMemoApp,
  chat: openChatApp,
  photos: openPhotosApp,
  settings: openSettingsApp,
  dev: openDevApp,
};

export function LauncherScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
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
            런처 (`@base/launcher`) — 기능은 각 앱으로 분리. scheme `base://`
          </Text>
          {!isLoading && isAuthenticated && session ? (
            <Text variant="caption" tone="muted">
              로그인됨 · {session.name} ({session.email}) · Auth 앱 세션 (앱별 sandbox)
            </Text>
          ) : !isLoading ? (
            <Text variant="caption" tone="muted">
              로그인은 Auth 앱에서
            </Text>
          ) : null}
        </Stack>

        {!isLoading && !isAuthenticated ? (
          <Button label="Auth 앱 · 로그인" variant="primary" onPress={() => void openAuthApp()} />
        ) : !isLoading ? (
          <Button
            label="Settings 앱"
            variant="secondary"
            onPress={() => void openSettingsApp()}
          />
        ) : null}

        <View style={styles.section}>
          <Text variant="label" tone="secondary" style={{ marginBottom: theme.spacing.x2 }}>
            앱
          </Text>
          <View
            style={{
              borderRadius: theme.radius.lg,
              borderWidth: StyleSheet.hairlineWidth,
              borderColor: theme.colors.border.muted,
              backgroundColor: theme.colors.background.secondary,
              overflow: 'hidden',
            }}>
            {LAUNCHER_APPS.map((item, index) => (
              <ListRow
                key={item.id}
                title={item.title}
                subtitle={
                  item.yarnScript
                    ? `yarn ${item.yarnScript} · ${item.description}`
                    : item.description
                }
                showSeparator={index < LAUNCHER_APPS.length - 1}
                showChevron
                onPress={() => void OPEN_BY_ID[item.id]?.()}
              />
            ))}
          </View>
          {__DEV__ ? (
            <Text variant="caption" tone="muted" style={{ marginTop: theme.spacing.x3 }}>
              __DEV__: Metro는 앱마다 포트 분리 (launcher 8081, dev 8082, …)
            </Text>
          ) : null}
        </View>
      </Stack>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  section: { marginTop: 8 },
});
