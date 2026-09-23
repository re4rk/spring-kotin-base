import { palette } from '../tokens/colors';
import { radius } from '../tokens/radius';
import { spacing } from '../tokens/spacing';
import { textVariants } from '../tokens/typography';
import type { Theme } from './types';

/** 다크 — iOS 반전 흰 버튼 대신 국내 앱처럼 primary 블루 유지 */
export const darkTheme: Theme = {
  scheme: 'dark',
  colors: {
    background: {
      primary: '#17171C',
      secondary: '#101012',
      scrim: 'rgba(0, 0, 0, 0.55)',
    },
    surface: {
      default: '#1F1F23',
      elevated: '#26262B',
      glassFallback: 'rgba(38, 38, 43, 0.88)',
    },
    text: {
      primary: '#F2F4F6',
      secondary: '#ADB5BD',
      muted: palette.neutral400,
      inverse: palette.neutral0,
      onGlass: '#F2F4F6',
      onGlassMuted: '#ADB5BD',
      onSurface: '#F2F4F6',
      onSurfaceMuted: '#ADB5BD',
    },
    border: {
      default: '#3A3A40',
      muted: 'rgba(255, 255, 255, 0.08)',
    },
    interactive: {
      primary: '#4593FC',
      primaryPressed: palette.blue500,
      secondary: '#2B2B30',
    },
    status: {
      error: '#FF6B6B',
      success: palette.greenSuccessDark,
    },
  },
  spacing,
  radius,
  typography: { variants: textVariants },
};
