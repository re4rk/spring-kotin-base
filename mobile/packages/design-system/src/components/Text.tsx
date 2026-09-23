import { Text as RNText, type TextProps as RNTextProps, type TextStyle } from 'react-native';

import { useTheme } from '../context/DesignSystemProvider';
import type { TextVariant } from '../tokens/typography';

export type TextTone =
  | 'primary'
  | 'secondary'
  | 'muted'
  | 'inverse'
  | 'onGlass'
  | 'onGlassMuted'
  | 'onSurface'
  | 'onSurfaceMuted'
  | 'interactive';

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  tone?: TextTone;
}

const toneColorKey: Record<TextTone, keyof ReturnType<typeof useTheme>['colors']['text']> = {
  primary: 'primary',
  secondary: 'secondary',
  muted: 'muted',
  inverse: 'inverse',
  onGlass: 'onGlass',
  onGlassMuted: 'onGlassMuted',
  onSurface: 'onSurface',
  onSurfaceMuted: 'onSurfaceMuted',
  interactive: 'primary',
};

export function Text({ variant = 'body', tone = 'primary', style, ...props }: TextProps) {
  const theme = useTheme();
  const variantStyle = theme.typography.variants[variant];
  const colorKey = tone === 'interactive' ? undefined : toneColorKey[tone];
  const color =
    tone === 'interactive'
      ? theme.colors.interactive.primary
      : theme.colors.text[colorKey ?? 'primary'];

  return <RNText style={[variantStyle, { color }, style as TextStyle]} {...props} />;
}
