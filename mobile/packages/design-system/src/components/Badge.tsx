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
      ? paletteTint(theme.colors.interactive.primary, 0.12)
      : variant === 'success'
        ? paletteTint(theme.colors.status.success, 0.14)
        : variant === 'error'
          ? paletteTint(theme.colors.status.error, 0.12)
          : theme.colors.interactive.secondary;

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
          paddingHorizontal: theme.spacing.x3,
          paddingVertical: theme.spacing.x1,
          borderRadius: theme.radius.full,
          backgroundColor,
        },
        style,
      ]}
      {...props}>
      <Text variant="caption" tone="primary" style={{ color: labelColor, fontWeight: '600' }}>
        {label}
      </Text>
    </View>
  );
}

function paletteTint(hex: string, alpha: number): string {
  if (hex.startsWith('#') && hex.length === 7) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return hex;
}
