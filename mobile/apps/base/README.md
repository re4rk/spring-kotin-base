# @base/base

대표 Expo 앱 (EAS slug `base`). **Expo Router 진입점 = `app/`**

## `app/` 구조

```
app/
  _layout.tsx          ← Shell + Root Stack (tabs only)
  +not-found.tsx
  (tabs)/              ← Home · Settings (JS Tabs)
    _layout.tsx
    index.tsx          → HomeScreen
    settings.tsx       → @base/settings/settings
```

Feature 앱(Memo, Chat, Auth, …)은 **각자 `apps/<name>/app/`** — Home에서 **`base-<feature>://`** 로만 연결.

## Memo

- **독립 앱:** `@base/memo` · scheme `base-memo://`
- base `app/memo/` 호스팅 없음

## (선택) feature를 base Stack에 붙일 때

1. `apps/<feature>/host/`
2. `host.routes.json` `stackHosts` + `yarn sync:base-hosts`
3. `app/_layout.tsx`에 `Stack.Screen`
