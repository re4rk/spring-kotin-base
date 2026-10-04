import { useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, useTheme } from '@base/design-system';

import { AddScreen } from '../add/AddScreen';
import { SearchScreen } from '../search/SearchScreen';
import { MemoArchiveRouteScreen } from './MemoArchiveRouteScreen';

const TABS = ['archive', 'add', 'search', 'close'] as const;

type MemoTab = (typeof TABS)[number];

const LABELS: Record<MemoTab, string> = {
  archive: 'Archive',
  add: 'Add',
  search: 'Search',
  close: 'Close',
};

/** 셸 `app/memo`가 이 네비게이터 하나만 올린다. 내부 화면은 호스트 라우트가 아니다. */
export function MemoShellNavigator({ onClose }: { onClose: () => void }) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<Exclude<MemoTab, 'close'>>('archive');
  const web = Platform.OS === 'web';

  const bar = (
    <View
      accessibilityRole="tablist"
      style={{
        flexDirection: 'row',
        borderTopWidth: web ? 0 : StyleSheet.hairlineWidth,
        borderBottomWidth: web ? StyleSheet.hairlineWidth : 0,
        borderColor: theme.colors.border.muted,
        backgroundColor: theme.colors.background.primary,
        paddingTop: web ? insets.top : theme.spacing.x2,
        paddingBottom: web ? theme.spacing.x2 : Math.max(insets.bottom, theme.spacing.x2),
      }}>
      {TABS.map((id) => {
        const selected = id !== 'close' && tab === id;
        return (
          <Pressable
            key={id}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => {
              if (id === 'close') {
                onClose();
                return;
              }
              setTab(id);
            }}
            style={{ flex: 1, alignItems: 'center', paddingVertical: theme.spacing.x2 }}>
            <Text variant="label" tone={selected ? 'primary' : 'muted'}>
              {LABELS[id]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.background.primary }]}>
      {web ? bar : null}
      <View style={styles.body}>
        {tab === 'archive' ? <MemoArchiveRouteScreen includeTopInset={!web} /> : null}
        {tab === 'add' ? <AddScreen includeTopInset={!web} /> : null}
        {tab === 'search' ? (
          <SearchScreen includeTopInset={!web} onOpenArchive={() => setTab('archive')} />
        ) : null}
      </View>
      {web ? null : bar}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  body: { flex: 1 },
});
