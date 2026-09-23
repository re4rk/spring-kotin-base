import type { TextVariant } from '../tokens/typography';
import type { radius } from '../tokens/radius';
import type { spacing } from '../tokens/spacing';

export type ColorScheme = 'light' | 'dark';

export interface ThemeColors {
  background: {
    primary: string;
    secondary: string;
    scrim: string;
  };
  surface: {
    default: string;
    elevated: string;
    glassFallback: string;
  };
  text: {
    primary: string;
    secondary: string;
    muted: string;
    inverse: string;
    onGlass: string;
    onGlassMuted: string;
    onSurface: string;
    onSurfaceMuted: string;
  };
  border: {
    default: string;
    muted: string;
  };
  interactive: {
    primary: string;
    primaryPressed: string;
    secondary: string;
  };
  status: {
    error: string;
    success: string;
  };
}

export interface Theme {
  scheme: ColorScheme;
  colors: ThemeColors;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: {
    variants: Record<TextVariant, import('react-native').TextStyle>;
  };
}
