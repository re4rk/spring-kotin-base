import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, useTheme } from '@base/design-system';

import { DevDesignSystemHubScreen } from './DevDesignSystemHubScreen';
import { DevExamplesHubScreen } from './DevExamplesHubScreen';
import { DevShellNavContext, type DevShellNav } from './devShellNav';
import { getFlowExampleEntry, isFlowExampleSlug } from './flowExampleRegistry';
import { DesignComponentsDemoScreen } from './screens/DesignComponentsDemoScreen';
import { FormDemoScreen } from './screens/FormDemoScreen';
import { MenuDemoScreen } from './screens/MenuDemoScreen';
import { NativeUiDemoScreen } from './screens/NativeUiDemoScreen';
import { SettingsDemoScreen } from './screens/SettingsDemoScreen';
import { CarrotWriteExampleScreen } from './screens/examples/CarrotWriteExampleScreen';
import { NotificationsExampleScreen } from './screens/examples/NotificationsExampleScreen';
import { ProfileExampleScreen } from './screens/examples/ProfileExampleScreen';
import { QuickActionsExampleScreen } from './screens/examples/QuickActionsExampleScreen';
import { ReaderExampleScreen } from './screens/examples/ReaderExampleScreen';

const TABS = ['design-system', 'examples'] as const;

type DevTab = (typeof TABS)[number];

const TAB_LABELS: Record<DevTab, string> = {
  'design-system': '디자인 시스템',
  examples: '예시',
};

type DevFrame = {
  title: string;
  Screen: ComponentType;
};

const STATIC_SCREENS: Record<string, DevFrame> = {
  'design-components': { title: '디자인 컴포넌트', Screen: DesignComponentsDemoScreen },
  form: { title: '폼 템플릿', Screen: FormDemoScreen },
  settings: { title: '설정 템플릿', Screen: SettingsDemoScreen },
  menu: { title: '메뉴 템플릿', Screen: MenuDemoScreen },
  'native-ui': { title: '네이티브 UI', Screen: NativeUiDemoScreen },
  'examples/profile': { title: '예시 · 프로필', Screen: ProfileExampleScreen },
  'examples/notifications': { title: '예시 · 알림', Screen: NotificationsExampleScreen },
  'examples/reader': { title: '예시 · 독서', Screen: ReaderExampleScreen },
  'examples/quick-actions': { title: '예시 · 빠른 작업', Screen: QuickActionsExampleScreen },
  'examples/carrot-write': { title: '예시 · 글쓰기', Screen: CarrotWriteExampleScreen },
};

function normalizeDevPath(href: string) {
  return href.replace(/^\//, '').replace(/^dev\//, '');
}

function resolveDevFrame(href: string): DevFrame | null {
  const segment = normalizeDevPath(href);
  const staticFrame = STATIC_SCREENS[segment];
  if (staticFrame) {
    return staticFrame;
  }
  const flow = segment.startsWith('examples/') ? segment.slice('examples/'.length) : '';
  if (!isFlowExampleSlug(flow)) {
    return null;
  }
  const entry = getFlowExampleEntry(flow);
  return { title: entry.stackTitle, Screen: entry.Screen };
}

/** 셸 `app/dev`가 이 네비게이터 하나만 올린다. 카탈로그 화면은 `@base/dev`가 가진다. */
export function DevShellNavigator({ onClose }: { onClose: () => void }) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const [tab, setTab] = useState<DevTab>('design-system');
  const [stack, setStack] = useState<string[]>([]);
  const stackRef = useRef(stack);
  stackRef.current = stack;
  const web = Platform.OS === 'web';
  const current = stack[stack.length - 1];
  const frame = current ? resolveDevFrame(current) : null;

  useEffect(() => {
    const sub = navigation.addListener('beforeRemove', (event) => {
      if (stackRef.current.length === 0) {
        return;
      }
      event.preventDefault();
      setStack((prev) => prev.slice(0, -1));
    });
    return () => sub();
  }, [navigation]);

  useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false, headerRight: () => null });
  }, [navigation, current]);

  const shellNavigation = useMemo<DevShellNav>(
    () => ({
      open: (href) => {
        const segment = normalizeDevPath(href);
        if (!resolveDevFrame(segment)) {
          return;
        }
        setStack((prev) => [...prev, segment]);
      },
      back: () => {
        setStack((prev) => {
          if (prev.length === 0) {
            onClose();
            return prev;
          }
          return prev.slice(0, -1);
        });
      },
    }),
    [onClose],
  );

  const bar = (
    <View
      accessibilityRole="tablist"
      style={{
        flexDirection: 'row',
        borderTopWidth: web ? 0 : StyleSheet.hairlineWidth,
        borderBottomWidth: web ? StyleSheet.hairlineWidth : 0,
        borderColor: theme.colors.border.muted,
        backgroundColor: theme.colors.background.primary,
        paddingBottom: web ? theme.spacing.x2 : Math.max(insets.bottom, theme.spacing.x2),
        paddingTop: theme.spacing.x2,
      }}>
      {TABS.map((id) => {
        const selected = tab === id;
        return (
          <Pressable
            key={id}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => setTab(id)}
            style={{ flex: 1, alignItems: 'center', paddingVertical: theme.spacing.x2 }}>
            <Text variant="label" tone={selected ? 'primary' : 'muted'}>
              {TAB_LABELS[id]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );

  const headerTitle = frame?.title ?? TAB_LABELS[tab];

  return (
    <DevShellNavContext.Provider value={shellNavigation}>
      <View style={[styles.root, { backgroundColor: theme.colors.background.primary }]}>
        <View
          style={{
            paddingTop: insets.top,
            borderBottomWidth: StyleSheet.hairlineWidth,
            borderBottomColor: theme.colors.border.muted,
          }}>
          <View style={styles.header}>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                if (stack.length > 0) {
                  setStack((prev) => prev.slice(0, -1));
                  return;
                }
                onClose();
              }}
              hitSlop={8}>
              <Text variant="label" tone="primary">
                뒤로
              </Text>
            </Pressable>
            <Text variant="label" tone="primary" numberOfLines={1} style={styles.headerTitle}>
              {headerTitle}
            </Text>
          </View>
        </View>
        {frame ? (
          <View style={styles.body}>
            <FrameScreen Screen={frame.Screen} />
          </View>
        ) : (
          <View style={styles.body}>
            {web ? bar : null}
            <View style={styles.body}>
              {tab === 'design-system' ? (
                <DevDesignSystemHubScreen includeTopInset={false} />
              ) : (
                <DevExamplesHubScreen includeTopInset={false} />
              )}
            </View>
            {web ? null : bar}
          </View>
        )}
      </View>
    </DevShellNavContext.Provider>
  );
}

function FrameScreen({ Screen }: { Screen: ComponentType }) {
  return <Screen />;
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  body: { flex: 1 },
  header: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 12,
  },
  headerTitle: { flex: 1 },
});
