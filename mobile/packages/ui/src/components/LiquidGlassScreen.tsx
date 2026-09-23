import {
  Image,
  StyleSheet,
  View,
  type ImageSourcePropType,
  type ViewProps,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Stack, Text, useTheme } from '@base/mobile-design-system';

import { GlassSurface } from './GlassSurface';
import { useGlassTone } from '../glass/useGlassTone';

export type LiquidGlassScreenProps = ViewProps & {
  title: string;
  subtitle?: string;
  backgroundSource: ImageSourcePropType;
  children?: React.ReactNode;
  showFallbackHint?: boolean;
};

export function LiquidGlassScreen({
  title,
  subtitle,
  backgroundSource,
  children,
  showFallbackHint = true,
  style,
  ...rest
}: LiquidGlassScreenProps) {
  const theme = useTheme();
  const { glassReady, primary: textTone, muted: mutedTone } = useGlassTone();
  const insets = useSafeAreaInsets();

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
      <Image
        source={backgroundSource}
        style={styles.background}
        accessibilityIgnoresInvertColors
      />
      <View style={[styles.scrim, { backgroundColor: theme.colors.background.scrim }]} />

      <GlassSurface
        radius="2xl"
        padding="x8"
        isInteractive
        style={[styles.card, style]}>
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
          {showFallbackHint && !glassReady ? (
            <Text variant="caption" tone="onSurfaceMuted" style={[styles.centered, styles.hint]}>
              Liquid Glass는 iOS 26+에서 표시됩니다.
            </Text>
          ) : null}
        </Stack>
      </GlassSurface>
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
  },
  centered: {
    textAlign: 'center',
  },
  hint: {
    marginTop: 8,
  },
});
