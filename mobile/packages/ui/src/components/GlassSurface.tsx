import { View, type ViewProps, type ViewStyle } from 'react-native';
import { GlassView, type GlassStyle } from 'expo-glass-effect';
import {
  useTheme,
  type RadiusToken,
  type SpacingToken,
} from '@base/mobile-design-system';

import { isLiquidGlassReady } from '../glass/isLiquidGlassReady';

export interface GlassSurfaceProps extends ViewProps {
  radius?: RadiusToken;
  padding?: SpacingToken;
  glassEffectStyle?: GlassStyle;
  isInteractive?: boolean;
}

export function GlassSurface({
  radius: radiusToken = '2xl',
  padding = 'x6',
  glassEffectStyle = 'regular',
  isInteractive = false,
  style,
  children,
  ...props
}: GlassSurfaceProps) {
  const theme = useTheme();
  const glassReady = isLiquidGlassReady();

  const shellStyle: ViewStyle = {
    borderRadius: theme.radius[radiusToken],
    padding: theme.spacing[padding],
    overflow: 'hidden',
  };

  if (glassReady) {
    return (
      <GlassView
        style={[shellStyle, style as ViewStyle]}
        glassEffectStyle={glassEffectStyle}
        isInteractive={isInteractive}
        colorScheme="auto"
        {...props}>
        {children}
      </GlassView>
    );
  }

  return (
    <View
      style={[
        shellStyle,
        { backgroundColor: theme.colors.surface.glassFallback },
        style as ViewStyle,
      ]}
      {...props}>
      {children}
    </View>
  );
}
