import { ScrollView, StyleSheet, View } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Stack, Text, useTheme } from '@base/design-system';
import { ListRow } from '@base/ui';

import { openDevApp } from './appLinks';
import { HOME_APPS } from './apps';

const APP_HREF: Record<string, Href> = {
  auth: '/auth/login',
  memo: '/memo',
  chat: '/chat',
  photos: '/photos',
};

export function ListScreen() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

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
        <Text variant="display" tone="primary">
          목록
        </Text>
        <View
          style={{
            borderRadius: theme.radius.lg,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.border.muted,
            backgroundColor: theme.colors.background.secondary,
            overflow: 'hidden',
          }}>
          {HOME_APPS.map((item, index) => (
            <ListRow
              key={item.id}
              title={item.title}
              subtitle={
                item.yarnScript ? `yarn ${item.yarnScript} · ${item.description}` : item.description
              }
              showSeparator={index < HOME_APPS.length - 1}
              showChevron
              onPress={() => {
                const href = APP_HREF[item.id];
                if (href) {
                  router.push(href);
                  return;
                }
                void openDevApp();
              }}
            />
          ))}
        </View>
      </Stack>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
