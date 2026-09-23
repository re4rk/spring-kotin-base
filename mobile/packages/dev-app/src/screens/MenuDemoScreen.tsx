import { useRef, useState } from 'react';
import { Alert, Pressable, View } from 'react-native';
import { Surface, Text, useTheme } from '@base/mobile-design-system';
import {
  NativeMenu,
  PopoverMenu,
  SettingsScreen,
  SettingsSection,
  usePopoverMenu,
  type PopoverMenuAnchor,
} from '@base/mobile-ui';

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

function NativeDemoRowItem({ row }: { row: DemoRow }) {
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

function PopoverDemoRowItem({
  row,
  onOpenMenu,
}: {
  row: DemoRow;
  onOpenMenu: (row: DemoRow, anchor: PopoverMenuAnchor) => void;
}) {
  const theme = useTheme();
  const anchorRef = useRef<View>(null);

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
        <View ref={anchorRef} collapsable={false}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="더 보기"
            hitSlop={12}
            onPress={() => {
              anchorRef.current?.measureInWindow((x, y, width, height) => {
                onOpenMenu(row, { x, y, width, height });
              });
            }}
            style={({ pressed }) => ({
              padding: theme.spacing.x2,
              opacity: pressed ? 0.5 : 1,
            })}>
            <Text variant="title" tone="muted">
              ⋯
            </Text>
          </Pressable>
        </View>
      </View>
    </Surface>
  );
}

export function MenuDemoScreen() {
  const popover = usePopoverMenu();
  const [activeRow, setActiveRow] = useState<DemoRow | null>(null);

  const openPopover = (row: DemoRow, anchor: PopoverMenuAnchor) => {
    setActiveRow(row);
    popover.openAtAnchor(anchor);
  };

  return (
    <>
      <SettingsScreen title="메뉴" subtitle="NativeMenu (@expo/ui) · PopoverMenu (JS fallback)">
        <SettingsSection
          title="Native · iOS Menu / Android Dropdown"
          footer="SwiftUI Menu (탭). long-press는 NativeMenu shouldOpenOnLongPress.">
          {ROWS.map((row) => (
            <NativeDemoRowItem key={`native-${row.id}`} row={row} />
          ))}
        </SettingsSection>

        <SettingsSection
          title="Popover · JS + GlassSurface"
          footer="네이티브 API 없을 때·커스텀 앵커용. iOS 26+ glassFallback/Liquid Glass.">
          {ROWS.map((row) => (
            <PopoverDemoRowItem key={`popover-${row.id}`} row={row} onOpenMenu={openPopover} />
          ))}
        </SettingsSection>
      </SettingsScreen>

      <PopoverMenu
        {...popover.menuProps}
        title={activeRow?.title}
        actions={[
          { label: '수정', onPress: () => Alert.alert('수정', activeRow?.title ?? '') },
          { label: '공유', onPress: () => Alert.alert('공유', activeRow?.title ?? '') },
          {
            label: '삭제',
            destructive: true,
            onPress: () => Alert.alert('삭제', `${activeRow?.title ?? ''} 삭제됨`),
          },
        ]}
      />
    </>
  );
}
