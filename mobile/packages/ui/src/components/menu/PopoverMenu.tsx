import { Modal, Pressable, useWindowDimensions, View, type ViewStyle } from 'react-native';
import { Text, useTheme } from '@base/mobile-design-system';

import { GlassSurface } from '../GlassSurface';
import type { PopoverMenuAction, PopoverMenuAnchor } from './types';

export type PopoverMenuProps = {
  visible: boolean;
  anchor: PopoverMenuAnchor | null;
  onClose: () => void;
  actions: PopoverMenuAction[];
  title?: string;
};

const ROW_HEIGHT = 44;
const MENU_MIN_WIDTH = 200;
const MENU_MAX_WIDTH = 280;
const GAP = 8;

export function PopoverMenu({ visible, anchor, onClose, actions, title }: PopoverMenuProps) {
  const theme = useTheme();
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();

  if (!visible || !anchor) {
    return null;
  }

  const menuWidth = Math.min(
    MENU_MAX_WIDTH,
    Math.max(MENU_MIN_WIDTH, anchor.width + theme.spacing.x8),
  );
  const headerHeight = title ? 36 : 0;
  const menuHeight = headerHeight + actions.length * ROW_HEIGHT + theme.spacing.x2;

  let left = anchor.x + anchor.width - menuWidth;
  left = Math.max(theme.spacing.x4, Math.min(left, windowWidth - menuWidth - theme.spacing.x4));

  let top = anchor.y + anchor.height + GAP;
  if (top + menuHeight > windowHeight - theme.spacing.x4) {
    top = anchor.y - menuHeight - GAP;
  }
  top = Math.max(theme.spacing.x4, top);

  const runAction = (action: PopoverMenuAction) => {
    if (action.disabled) {
      return;
    }
    onClose();
    action.onPress();
  };

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="닫기"
        onPress={onClose}
        style={{ flex: 1, backgroundColor: theme.colors.background.scrim }}>
        <Pressable
          onPress={(event) => event.stopPropagation()}
          style={{
            position: 'absolute',
            top,
            left,
            width: menuWidth,
          }}>
          <GlassSurface radius="lg" padding="none" isInteractive glassEffectStyle="regular">
            {title ? (
              <View
                style={{
                  paddingHorizontal: theme.spacing.x4,
                  paddingVertical: theme.spacing.x2,
                  borderBottomWidth: 1,
                  borderBottomColor: theme.colors.border.muted,
                }}>
                <Text variant="caption" tone="onSurfaceMuted" numberOfLines={1}>
                  {title}
                </Text>
              </View>
            ) : null}
            {actions.map((action, index) => (
              <PopoverMenuRow
                key={`${action.label}-${index}`}
                action={action}
                onPress={() => runAction(action)}
                showSeparator={index < actions.length - 1}
              />
            ))}
          </GlassSurface>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function PopoverMenuRow({
  action,
  onPress,
  showSeparator,
}: {
  action: PopoverMenuAction;
  onPress: () => void;
  showSeparator: boolean;
}) {
  const theme = useTheme();
  const destructiveColor = theme.colors.status.error;

  return (
    <View>
      <Pressable
        accessibilityRole="button"
        disabled={action.disabled}
        onPress={onPress}
        style={({ pressed }) => [
          {
            minHeight: ROW_HEIGHT,
            justifyContent: 'center',
            paddingHorizontal: theme.spacing.x4,
            opacity: action.disabled ? 0.4 : pressed ? 0.65 : 1,
          } as ViewStyle,
        ]}>
        <Text
          variant="body"
          tone={action.destructive ? 'primary' : 'onSurface'}
          style={action.destructive ? { color: destructiveColor } : undefined}>
          {action.label}
        </Text>
      </Pressable>
      {showSeparator ? (
        <View
          style={{
            height: 1,
            marginLeft: theme.spacing.x4,
            backgroundColor: theme.colors.border.muted,
          }}
        />
      ) : null}
    </View>
  );
}
