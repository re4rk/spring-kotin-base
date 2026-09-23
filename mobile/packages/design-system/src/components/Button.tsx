import { Pressable, type PressableProps, type ViewStyle } from 'react-native';

import { useTheme } from '../context/DesignSystemProvider';
import { Text } from './Text';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

export interface ButtonProps extends Omit<PressableProps, 'children'> {
  label: string;
  variant?: ButtonVariant;
  loading?: boolean;
}

export function Button({ label, variant = 'primary', loading, disabled, style, ...props }: ButtonProps) {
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
          backgroundColor: pressed && variant === 'primary'
            ? theme.colors.interactive.primaryPressed
            : backgroundColor,
          borderRadius: theme.radius.md,
          paddingVertical: theme.spacing.x3,
          paddingHorizontal: theme.spacing.x5,
          alignItems: 'center',
          opacity: disabled || loading ? 0.5 : 1,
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
