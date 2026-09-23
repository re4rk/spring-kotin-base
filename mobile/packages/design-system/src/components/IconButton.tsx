import type { ReactNode } from 'react';
import { Pressable, type PressableProps, type ViewStyle } from 'react-native';

import { useTheme } from '../context/DesignSystemProvider';
import type { SpacingToken } from '../tokens/spacing';

export type IconButtonProps = Omit<PressableProps, 'children'> & {
  accessibilityLabel: string;
  children: ReactNode;
  size?: SpacingToken;
  variant?: 'ghost' | 'filled';
};

export function IconButton({
  accessibilityLabel,
  children,
  size = 'x5',
  variant = 'ghost',
  disabled,
  style,
  ...props
}: IconButtonProps) {
  const theme = useTheme();
  const side = theme.spacing[size] * 2 + theme.spacing.x3;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      disabled={disabled}
      hitSlop={8}
      style={({ pressed }) => [
        {
          minWidth: side,
          minHeight: side,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: theme.radius.md,
          backgroundColor:
            variant === 'filled' ? theme.colors.interactive.secondary : 'transparent',
          opacity: disabled ? 0.4 : pressed ? 0.65 : 1,
        },
        style as ViewStyle,
      ]}
      {...props}>
      {children}
    </Pressable>
  );
}
