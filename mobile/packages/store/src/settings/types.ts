export type ThemePreference = 'system' | 'light' | 'dark';

/** BCP 47 (앱 i18n 붙일 때 확장) */
export type AppLocale = 'ko' | 'en';

export type GlobalConfig = {
  themePreference: ThemePreference;
  locale: AppLocale;
  pushEnabled: boolean;
  analyticsEnabled: boolean;
};
