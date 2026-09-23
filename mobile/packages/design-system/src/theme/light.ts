import { palette } from '../tokens/colors';
import { radius } from '../tokens/radius';
import { spacing } from '../tokens/spacing';
import { textVariants } from '../tokens/typography';
import type { Theme } from './types';

export const lightTheme: Theme = {
  scheme: 'light',
  colors: {
    background: {
      primary: palette.neutral0,
      secondary: palette.neutral50,
      scrim: 'rgba(0,0,0,0.18)',
    },
    surface: {
      default: palette.neutral0,
      elevated: palette.neutral50,
      glassFallback: 'rgba(255,255,255,0.72)',
    },
    text: {
      primary: palette.neutral950,
      secondary: palette.neutral600,
      muted: palette.neutral400,
      inverse: palette.neutral0,
      onGlass: palette.neutral0,
      onGlassMuted: 'rgba(255,255,255,0.65)',
      onSurface: palette.neutral950,
      onSurfaceMuted: palette.neutral600,
    },
    border: {
      default: palette.neutral100,
      muted: 'rgba(0,0,0,0.08)',
    },
    interactive: {
      primary: palette.blue500,
      primaryPressed: palette.blue600,
      secondary: palette.neutral100,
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
