import type { ColorScheme, Theme } from './types';
import { darkTheme } from './dark';
import { lightTheme } from './light';

export type { ColorScheme, Theme, ThemeColors } from './types';
export { lightTheme, darkTheme };

export function getTheme(scheme: ColorScheme): Theme {
  return scheme === 'dark' ? darkTheme : lightTheme;
}
