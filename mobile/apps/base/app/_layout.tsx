import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { DynamicColorIOS, Platform } from 'react-native';
import { useTheme } from '@base/design-system';
import { AppShellRootLayout } from '@base/app-shell';

export { ErrorBoundary } from 'expo-router';

export default function RootLayout() {
  return (
    <AppShellRootLayout
      storageKeyPrefix="@base/base/"
      spaceMonoFontModule={require('../assets/fonts/SpaceMono-Regular.ttf')}>
      <BaseNativeTabs />
    </AppShellRootLayout>
  );
}

function BaseNativeTabs() {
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
      <NativeTabs.Trigger name="index" disableTransparentOnScrollEdge>
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'house', selected: 'house.fill' }}
          md="home"
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="memo" disableTransparentOnScrollEdge>
        <NativeTabs.Trigger.Label>Memo</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'note.text', selected: 'note.text' }}
          md="edit_note"
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="settings" disableTransparentOnScrollEdge>
        <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'gearshape', selected: 'gearshape.fill' }}
          md="settings"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
