# @base/store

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
} from '@base/store';

<AppStoreProvider authStorage={{ keyPrefix: '@base/base/' }}>
  …
</AppStoreProvider>
```

- **`useAuth()`** — 세션·signIn/signUp/signOut (`@base/api-core` 호출 후 persist)  
- **`useSettings()`** — global config  
- **`useResolvedColorScheme()`** — DS / Navigation color scheme  

HTTP 연동: `@base/api-core`의 `authApi` mock → TODO real client. 세션에 access/refresh 토큰 저장.
