import { View, type ViewProps, type ViewStyle } from 'react-native';

import { useTheme } from '../context/DesignSystemProvider';
import type { RadiusToken } from '../tokens/radius';
import type { SpacingToken } from '../tokens/spacing';

export type SurfaceVariant = 'default' | 'elevated' | 'glassFallback';

export interface SurfaceProps extends ViewProps {
  variant?: SurfaceVariant;
  radius?: RadiusToken;
  padding?: SpacingToken;
}

export function Surface({
  variant = 'default',
  radius: radiusToken = 'lg',
  padding = 'x6',
  style,
  ...props
}: SurfaceProps) {
  const theme = useTheme();
  const backgroundColor = theme.colors.surface[variant];

  return (
    <View
      style={[
        {
          backgroundColor,
          borderRadius: theme.radius[radiusToken],
          padding: theme.spacing[padding],
        },
        style as ViewStyle,
      ]}
      {...props}
    />
  );
}
