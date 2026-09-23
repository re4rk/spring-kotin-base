import { Pressable, Text as RNText, type TextStyle } from 'react-native';
import { useTheme } from '@base/mobile-design-system';

export type NativeHeaderTextButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  destructive?: boolean;
};

/** `headerRight` / `headerLeft`용 — OS 네이티브 헤더 안 텍스트 버튼 */
export function NativeHeaderTextButton({
  label,
  onPress,
  disabled,
  destructive,
}: NativeHeaderTextButtonProps) {
  const theme = useTheme();

  const color = destructive ? theme.colors.status.error : theme.colors.interactive.primary;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: Boolean(disabled) }}
      disabled={disabled}
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => ({
        paddingHorizontal: theme.spacing.x3,
        opacity: disabled ? 0.35 : pressed ? 0.65 : 1,
      })}>
      <RNText
        style={
          {
            color,
            fontSize: 15,
            fontWeight: '600',
          } satisfies TextStyle
        }>
        {label}
      </RNText>
    </Pressable>
  );
}
