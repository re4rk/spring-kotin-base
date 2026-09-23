import { useTheme, type ColorScheme, type Theme } from '@base/mobile-design-system';

/** DS 토큰 → @expo/ui community / Host tint 매핑 */
export type NativeBrand = {
  accent: string;
  accentPressed: string;
  destructive: string;
  /** SwiftUI Host · Compose Host `seedColor` */
  seedColor: string;
  minimumTrackTintColor: string;
  /** SegmentedControl `tintColor`, DateTime `accentColor` 등 */
  tintColor: string;
  themeVariant: ColorScheme;
};

export function nativeBrandFromTheme(theme: Theme): NativeBrand {
  const { interactive, status } = theme.colors;

  return {
    accent: interactive.primary,
    accentPressed: interactive.primaryPressed,
    destructive: status.error,
    seedColor: interactive.primary,
    minimumTrackTintColor: interactive.primary,
    tintColor: interactive.primary,
    themeVariant: theme.scheme,
  };
}

/** `DesignSystemProvider` 안에서 네이티브 accent/tint 기본값 */
export function useNativeBrand(): NativeBrand {
  return nativeBrandFromTheme(useTheme());
}
