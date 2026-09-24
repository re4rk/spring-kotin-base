export { AppStoreProvider, useAuth } from './context/AppStoreProvider';
export type { AppStoreProviderProps, AuthContextValue } from './context/AppStoreProvider';

export { useAuthStore } from './store/authStore';
export type { AuthStoreState } from './store/authStore';

export { GLOBAL_CONFIG_PERSIST_KEY, useSettingsStore } from './store/settingsStore';
export type { SettingsStoreState } from './store/settingsStore';

export { useSettings } from './hooks/useSettings';
export { useResolvedColorScheme } from './hooks/useResolvedColorScheme';

export { resolveColorScheme } from './settings/resolveColorScheme';
export type { SystemColorScheme } from './settings/resolveColorScheme';
export type {
  AppLocale,
  GlobalConfig,
  ThemePreference,
} from './settings/types';

export {
  clearAuthSession,
  configureAuthStorage,
  readAuthSession,
  writeAuthSession,
} from './session/sessionStorage';
export type { AuthSession, AuthStorageConfig } from './session/types';
