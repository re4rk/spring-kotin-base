import { Alert, Pressable, View } from 'react-native';
import { Surface, Text, useTheme } from '@base/mobile-design-system';
import { NativeMenu, SettingsScreen, SettingsSection } from '@base/mobile-ui';

type DemoRow = {
  id: string;
  title: string;
  subtitle: string;
};

const ROWS: DemoRow[] = [
  { id: '1', title: '블로그 포스트 A', subtitle: '초안 · 2026-03-24' },
  { id: '2', title: '블로그 포스트 B', subtitle: '게시됨 · 2026-03-20' },
];

function menuActionsForRow(row: DemoRow) {
  return [
    { id: `${row.id}-edit`, label: '수정' },
    { id: `${row.id}-share`, label: '공유' },
    { id: `${row.id}-delete`, label: '삭제', destructive: true },
  ];
}

function handleNativeAction(row: DemoRow, actionId: string) {
  if (actionId.endsWith('-delete')) {
    Alert.alert('삭제', `${row.title} 삭제됨`);
    return;
  }
  if (actionId.endsWith('-edit')) {
    Alert.alert('수정', row.title);
    return;
  }
  if (actionId.endsWith('-share')) {
    Alert.alert('공유', row.title);
  }
}

function DemoRowItem({ row }: { row: DemoRow }) {
  const theme = useTheme();

  return (
    <Surface variant="elevated" radius="xl" padding="x5" style={{ marginBottom: theme.spacing.x3 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.x3 }}>
        <View style={{ flex: 1 }}>
          <Text variant="title" tone="primary">
            {row.title}
          </Text>
          <Text variant="caption" tone="muted" style={{ marginTop: theme.spacing.x1 }}>
            {row.subtitle}
          </Text>
        </View>
        <NativeMenu
          title={row.title}
          actions={menuActionsForRow(row)}
          onAction={(actionId) => handleNativeAction(row, actionId)}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="더 보기"
            hitSlop={12}
            style={({ pressed }) => ({
              padding: theme.spacing.x2,
              opacity: pressed ? 0.5 : 1,
            })}>
            <Text variant="title" tone="muted">
              ⋯
            </Text>
          </Pressable>
        </NativeMenu>
      </View>
    </Surface>
  );
}

export function MenuDemoScreen() {
  return (
    <SettingsScreen title="메뉴" subtitle="NativeMenu (@expo/ui/community/menu)">
      <SettingsSection
        title="iOS Menu · Android Dropdown"
        footer="iOS: SwiftUI Menu · Android: Material Dropdown (⋯ 탭). Web은 트리거만. Android는 트리거에 Pressable 중첩 금지 — NativeMenu가 자동 처리.">
        {ROWS.map((row) => (
          <DemoRowItem key={row.id} row={row} />
        ))}
      </SettingsSection>
    </SettingsScreen>
  );
}
