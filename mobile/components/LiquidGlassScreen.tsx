import { Image, StyleSheet, View, type ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  GlassView,
  isGlassEffectAPIAvailable,
  isLiquidGlassAvailable,
} from 'expo-glass-effect';
import { Stack, Text, useTheme } from '@base/mobile-design-system';

const BACKGROUND_URI =
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=1800&fit=crop';

type LiquidGlassScreenProps = ViewProps & {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
};

export function isLiquidGlassReady() {
  return isGlassEffectAPIAvailable() && isLiquidGlassAvailable();
}

/**
 * Full-screen scaffold with Liquid Glass content card (iOS 26+).
 * Falls back to a translucent panel when the native API is unavailable.
 */
export function LiquidGlassScreen({
  title,
  subtitle,
  children,
  style,
  ...rest
}: LiquidGlassScreenProps) {
  const theme = useTheme();
  const glassReady = isLiquidGlassReady();
  const insets = useSafeAreaInsets();
  const textTone = glassReady ? 'onGlass' : 'onSurface';
  const mutedTone = glassReady ? 'onGlassMuted' : 'onSurfaceMuted';

  return (
    <View
      style={[
        styles.root,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingHorizontal: theme.spacing.x6,
        },
      ]}
      {...rest}>
      <Image source={{ uri: BACKGROUND_URI }} style={styles.background} accessibilityIgnoresInvertColors />
      <View style={[styles.scrim, { backgroundColor: theme.colors.background.scrim }]} />

      {glassReady ? (
        <GlassView
          style={[
            styles.card,
            {
              borderRadius: theme.radius['2xl'],
              paddingVertical: theme.spacing.x8,
              paddingHorizontal: theme.spacing.x6,
            },
            style,
          ]}
          glassEffectStyle="regular"
          isInteractive
          colorScheme="auto">
          <Stack gap="x2" align="center">
            <Text variant="display" tone={textTone} style={styles.centered}>
              {title}
            </Text>
            {subtitle ? (
              <Text variant="body" tone={mutedTone} style={styles.centered}>
                {subtitle}
              </Text>
            ) : null}
            {children}
          </Stack>
        </GlassView>
      ) : (
        <View
          style={[
            styles.card,
            {
              borderRadius: theme.radius['2xl'],
              paddingVertical: theme.spacing.x8,
              paddingHorizontal: theme.spacing.x6,
              backgroundColor: theme.colors.surface.glassFallback,
            },
            style,
          ]}>
          <Stack gap="x2" align="center">
            <Text variant="display" tone={textTone} style={styles.centered}>
              {title}
            </Text>
            {subtitle ? (
              <Text variant="body" tone={mutedTone} style={styles.centered}>
                {subtitle}
              </Text>
            ) : null}
            {children}
            <Text variant="caption" tone="onSurfaceMuted" style={[styles.centered, styles.hint]}>
              Liquid Glass는 iOS 26+에서 표시됩니다.
            </Text>
          </Stack>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
  },
  background: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
  },
  scrim: {
    ...StyleSheet.absoluteFill,
  },
  card: {
    alignItems: 'center',
    overflow: 'hidden',
  },
  centered: {
    textAlign: 'center',
  },
  hint: {
    marginTop: 8,
  },
});
