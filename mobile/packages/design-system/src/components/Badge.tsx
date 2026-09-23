import { View, type ViewProps } from 'react-native';

import { useTheme } from '../context/DesignSystemProvider';
import { Text } from './Text';

export type BadgeVariant = 'neutral' | 'primary' | 'success' | 'error';

export type BadgeProps = ViewProps & {
  label: string;
  variant?: BadgeVariant;
};

export function Badge({ label, variant = 'neutral', style, ...props }: BadgeProps) {
  const theme = useTheme();

  const backgroundColor =
    variant === 'primary'
      ? theme.colors.interactive.secondary
      : variant === 'success'
        ? `${theme.colors.status.success}22`
        : variant === 'error'
          ? `${theme.colors.status.error}22`
          : theme.colors.border.muted;

  const labelColor =
    variant === 'primary'
      ? theme.colors.interactive.primary
      : variant === 'success'
        ? theme.colors.status.success
        : variant === 'error'
          ? theme.colors.status.error
          : theme.colors.text.secondary;

  return (
    <View
      style={[
        {
          alignSelf: 'flex-start',
          paddingHorizontal: theme.spacing.x2,
          paddingVertical: theme.spacing.x1,
          borderRadius: theme.radius.sm,
          backgroundColor,
        },
        style,
      ]}
      {...props}>
      <Text variant="caption" tone="primary" style={{ color: labelColor }}>
        {label}
      </Text>
    </View>
  );
}
