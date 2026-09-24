import { useSettingsStore } from '../store/settingsStore';

export function useSettings() {
  const themePreference = useSettingsStore((s) => s.themePreference);
  const locale = useSettingsStore((s) => s.locale);
  const pushEnabled = useSettingsStore((s) => s.pushEnabled);
  const analyticsEnabled = useSettingsStore((s) => s.analyticsEnabled);
  const hasHydrated = useSettingsStore((s) => s.hasHydrated);
  const setThemePreference = useSettingsStore((s) => s.setThemePreference);
  const setLocale = useSettingsStore((s) => s.setLocale);
  const setPushEnabled = useSettingsStore((s) => s.setPushEnabled);
  const setAnalyticsEnabled = useSettingsStore((s) => s.setAnalyticsEnabled);

  return {
    themePreference,
    locale,
    pushEnabled,
    analyticsEnabled,
    hasHydrated,
    setThemePreference,
    setLocale,
    setPushEnabled,
    setAnalyticsEnabled,
  };
}
