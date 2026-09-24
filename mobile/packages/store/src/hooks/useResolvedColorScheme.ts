import { useColorScheme as useSystemColorScheme } from 'react-native';

import { resolveColorScheme } from '../settings/resolveColorScheme';
import { useSettingsStore } from '../store/settingsStore';

/** `themePreference` + OS 설정 → DS / Navigation에 넣을 `'light' | 'dark'` */
export function useResolvedColorScheme(): 'light' | 'dark' {
  const themePreference = useSettingsStore((s) => s.themePreference);
  const system = useSystemColorScheme();
  return resolveColorScheme(themePreference, system);
}
