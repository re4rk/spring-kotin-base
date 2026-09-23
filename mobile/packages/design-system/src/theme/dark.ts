import { palette } from '../tokens/colors';
import { radius } from '../tokens/radius';
import { spacing } from '../tokens/spacing';
import { textVariants } from '../tokens/typography';
import type { Theme } from './types';

export const darkTheme: Theme = {
  scheme: 'dark',
  colors: {
    background: {
      primary: palette.neutral950,
      secondary: palette.neutral900,
      scrim: 'rgba(0,0,0,0.35)',
    },
    surface: {
      default: palette.neutral900,
      elevated: '#2c2c2e',
      glassFallback: 'rgba(44,44,46,0.85)',
    },
    text: {
      primary: palette.neutral0,
      secondary: palette.neutral100,
      muted: palette.neutral400,
      inverse: palette.neutral950,
      onGlass: palette.neutral0,
      onGlassMuted: 'rgba(255,255,255,0.65)',
      onSurface: palette.neutral0,
      onSurfaceMuted: palette.neutral400,
    },
    border: {
      default: '#38383a',
      muted: 'rgba(255,255,255,0.12)',
    },
    interactive: {
      primary: palette.neutral0,
      primaryPressed: palette.neutral100,
      secondary: '#38383a',
    },
    status: {
      error: palette.red500,
      success: palette.green500,
    },
  },
  spacing,
  radius,
  typography: { variants: textVariants },
};
