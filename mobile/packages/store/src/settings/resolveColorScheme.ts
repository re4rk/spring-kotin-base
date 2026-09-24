import type { ThemePreference } from './types';

export type SystemColorScheme = 'light' | 'dark' | 'unspecified' | null | undefined;

export function resolveColorScheme(
  preference: ThemePreference,
  system: SystemColorScheme,
): 'light' | 'dark' {
  if (preference === 'system') {
    return system === 'dark' ? 'dark' : 'light';
  }
  return preference;
}
