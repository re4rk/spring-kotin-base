import { View, type ViewProps, type ViewStyle } from 'react-native';

import { useTheme } from '../context/DesignSystemProvider';
import type { RadiusToken } from '../tokens/radius';
import type { SpacingToken } from '../tokens/spacing';

export type SurfaceVariant = 'default' | 'elevated' | 'glassFallback';

export interface SurfaceProps extends ViewProps {
  variant?: SurfaceVariant;
  radius?: RadiusToken;
  padding?: SpacingToken;
  /** 흰 카드 + hairline 테두리 (국내 앱 리스트·폼 카드) */
  bordered?: boolean;
}

export function Surface({
  variant = 'default',
  radius: radiusToken = 'xl',
  padding = 'x6',
  bordered = true,
  style,
  ...props
}: SurfaceProps) {
  const theme = useTheme();
  const backgroundColor = theme.colors.surface[variant];
  const showBorder = bordered && variant !== 'glassFallback';

  return (
    <View
      style={[
        {
          backgroundColor,
          borderRadius: theme.radius[radiusToken],
          padding: theme.spacing[padding],
          ...(showBorder
            ? {
                borderWidth: 1,
                borderColor: theme.colors.border.muted,
              }
            : null),
        },
        style as ViewStyle,
      ]}
      {...props}
    />
  );
}
