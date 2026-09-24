import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { AppLocale, GlobalConfig, ThemePreference } from '../settings/types';

export const GLOBAL_CONFIG_PERSIST_KEY = '@base/mobile-app/global-config';

export type SettingsStoreState = GlobalConfig & {
  hasHydrated: boolean;
  setThemePreference: (themePreference: ThemePreference) => void;
  setLocale: (locale: AppLocale) => void;
  setPushEnabled: (pushEnabled: boolean) => void;
  setAnalyticsEnabled: (analyticsEnabled: boolean) => void;
};

export const useSettingsStore = create<SettingsStoreState>()(
  persist(
    (set) => ({
      themePreference: 'system',
      locale: 'ko',
      pushEnabled: true,
      analyticsEnabled: false,
      hasHydrated: false,

      setThemePreference: (themePreference) => set({ themePreference }),
      setLocale: (locale) => set({ locale }),
      setPushEnabled: (pushEnabled) => set({ pushEnabled }),
      setAnalyticsEnabled: (analyticsEnabled) => set({ analyticsEnabled }),
    }),
    {
      name: GLOBAL_CONFIG_PERSIST_KEY,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        themePreference: state.themePreference,
        locale: state.locale,
        pushEnabled: state.pushEnabled,
        analyticsEnabled: state.analyticsEnabled,
      }),
      onRehydrateStorage: () => () => {
        useSettingsStore.setState({ hasHydrated: true });
      },
    },
  ),
);
