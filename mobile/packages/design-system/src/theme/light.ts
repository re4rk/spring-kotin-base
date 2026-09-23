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
      scrim: 'rgba(25, 31, 40, 0.45)',
    },
    surface: {
      default: palette.neutral0,
      elevated: palette.neutral0,
      glassFallback: 'rgba(255, 255, 255, 0.82)',
    },
    text: {
      primary: palette.neutral950,
      secondary: palette.neutral600,
      muted: palette.neutral400,
      inverse: palette.neutral0,
      onGlass: palette.neutral950,
      onGlassMuted: palette.neutral600,
      onSurface: palette.neutral950,
      onSurfaceMuted: palette.neutral600,
    },
    border: {
      default: palette.neutral100,
      muted: 'rgba(0, 0, 0, 0.04)',
    },
    interactive: {
      primary: palette.blue500,
      primaryPressed: palette.blue600,
      secondary: palette.neutral50,
    },
    status: {
      error: palette.red500,
      success: palette.greenSuccess,
    },
  },
  spacing,
  radius,
  typography: { variants: textVariants },
};
