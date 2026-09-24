import { MenuView } from '@expo/ui/community/menu';
import type { ReactNode } from 'react';
import { Platform, View } from 'react-native';

import { useNativeBrand } from '../../brand/useNativeBrand';
import { nativeMenuAndroidTrigger } from './nativeMenuAndroidTrigger';

export type NativeMenuAction = {
  id: string;
  label: string;
  destructive?: boolean;
  disabled?: boolean;
};

export type NativeMenuProps = {
  actions: NativeMenuAction[];
  onAction: (actionId: string) => void;
  shouldOpenOnLongPress?: boolean;
  title?: string;
  children: ReactNode;
  testID?: string;
};

/**
 * iOS SwiftUI Menu / ContextMenu, Android DropdownMenu (`@expo/ui`).
 * Web: trigger only (menu actions are not supported).
 * Android: nested `Pressable` / `IconButton` triggers are flattened so `MenuView` can open.
 */
export function NativeMenu({
  actions,
  onAction,
  shouldOpenOnLongPress = false,
  title,
  children,
  testID,
}: NativeMenuProps) {
  const brand = useNativeBrand();

  if (Platform.OS === 'web') {
    return <View testID={testID}>{children}</View>;
  }

  const trigger =
    Platform.OS === 'android' ? nativeMenuAndroidTrigger(children) : children;

  return (
    <MenuView
      testID={testID}
      title={title}
      colorScheme={Platform.OS === 'android' ? brand.themeVariant : undefined}
      shouldOpenOnLongPress={shouldOpenOnLongPress}
      actions={actions.map((action) => ({
        id: action.id,
        title: action.label,
        attributes: {
          destructive: action.destructive,
          disabled: action.disabled,
        },
      }))}
      onPressAction={(event) => {
        onAction(event.nativeEvent.event);
      }}>
      {trigger}
    </MenuView>
  );
}
