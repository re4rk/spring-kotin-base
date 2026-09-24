# @base/mobile-store

앱 **전역 상태** (Zustand): 인증 세션 + global config (테마, locale, 알림·분석).

| Store | persist | 역할 |
|-------|---------|------|
| `useAuthStore` | AsyncStorage (session API) | 로그인 세션 |
| `useSettingsStore` | Zustand `persist` | 테마, locale, 토글 설정 |

## 앱 연동

```tsx
import {
  AppStoreProvider,
  useAuth,
  useResolvedColorScheme,
  useSettings,
  useSettingsStore,
} from '@base/mobile-store';

<AppStoreProvider authStorage={{ keyPrefix: '@base/mobile-app/' }}>
  …
</AppStoreProvider>
```

- **`useAuth()`** — 세션·signIn/signOut  
- **`useSettings()`** — global config  
- **`useResolvedColorScheme()`** — DS / Navigation color scheme  

JWT·API 연동은 `@base/mobile-api` 추가 후 `useAuthStore` 확장.
