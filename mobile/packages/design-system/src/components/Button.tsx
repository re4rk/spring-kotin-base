import { Pressable, type PressableProps, type ViewStyle } from 'react-native';

import { useTheme } from '../context/DesignSystemProvider';
import { Text } from './Text';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

export interface ButtonProps extends Omit<PressableProps, 'children'> {
  label: string;
  variant?: ButtonVariant;
  loading?: boolean;
  /** primary 기본 true — 토스형 pill CTA */
  pill?: boolean;
}

export function Button({
  label,
  variant = 'primary',
  loading,
  disabled,
  pill = true,
  style,
  ...props
}: ButtonProps) {
  const theme = useTheme();

  const backgroundColor =
    variant === 'primary'
      ? theme.colors.interactive.primary
      : variant === 'secondary'
        ? theme.colors.interactive.secondary
        : 'transparent';

  const labelTone = variant === 'primary' ? 'inverse' : 'primary';

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || loading}
      style={({ pressed }) => [
        {
          backgroundColor:
            pressed && variant === 'primary'
              ? theme.colors.interactive.primaryPressed
              : pressed && variant === 'secondary'
                ? theme.colors.border.default
                : backgroundColor,
          borderRadius: pill ? theme.radius.lg : theme.radius.md,
          paddingVertical: theme.spacing.x4,
          paddingHorizontal: theme.spacing.x6,
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 52,
          opacity: disabled || loading ? 0.45 : 1,
          ...(variant === 'secondary'
            ? {
                borderWidth: 1,
                borderColor: theme.colors.border.default,
              }
            : null),
        },
        style as ViewStyle,
      ]}
      {...props}>
      <Text variant="label" tone={labelTone}>
        {loading ? '…' : label}
      </Text>
    </Pressable>
  );
}
