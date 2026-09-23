import { darkTheme, lightTheme } from '@base/mobile-design-system';

/** @deprecated Prefer `useTheme()` from `@base/mobile-design-system`. */
export default {
  light: {
    text: lightTheme.colors.text.primary,
    background: lightTheme.colors.background.primary,
    tint: lightTheme.colors.interactive.primary,
    tabIconDefault: lightTheme.colors.text.muted,
    tabIconSelected: lightTheme.colors.interactive.primary,
  },
  dark: {
    text: darkTheme.colors.text.primary,
    background: darkTheme.colors.background.primary,
    tint: darkTheme.colors.interactive.primary,
    tabIconDefault: darkTheme.colors.text.muted,
    tabIconSelected: darkTheme.colors.interactive.primary,
  },
};
