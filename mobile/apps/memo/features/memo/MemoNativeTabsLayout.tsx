import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { DynamicColorIOS, Platform } from 'react-native';
import { useTheme } from '@base/design-system';

/** Archive · Add · Search — standalone `@base/memo` 또는 `@base/base`의 `memo/` 세그먼트 */
export function MemoNativeTabsLayout() {
  const theme = useTheme();
  const tint = theme.colors.interactive.primary;
  const muted = theme.colors.text.muted;

  return (
    <NativeTabs
      minimizeBehavior="automatic"
      tintColor={tint}
      iconColor={
        Platform.OS === 'ios'
          ? {
              default: DynamicColorIOS({ light: muted, dark: muted }),
              selected: tint,
            }
          : { default: muted, selected: tint }
      }>
      <NativeTabs.Trigger name="archive" disableTransparentOnScrollEdge>
        <NativeTabs.Trigger.Label>Archive</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'archivebox', selected: 'archivebox.fill' }}
          md="inventory_2"
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="add" disableTransparentOnScrollEdge>
        <NativeTabs.Trigger.Label>Add</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'plus.circle', selected: 'plus.circle.fill' }}
          md="add_circle"
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="search" disableTransparentOnScrollEdge>
        <NativeTabs.Trigger.Label>Search</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'magnifyingglass', selected: 'magnifyingglass' }}
          md="search"
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="close" disableTransparentOnScrollEdge>
        <NativeTabs.Trigger.Label>Close</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'xmark.circle', selected: 'xmark.circle.fill' }}
          md="close"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
