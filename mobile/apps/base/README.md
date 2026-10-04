# @base/base

대표 Expo 앱 (EAS slug `base`). **Expo Router 진입점 = `app/`** (이 구조가 맞음).

## `app/`에 있어야 하는 것

```
app/
  _layout.tsx          ← Shell + Root Stack
  +not-found.tsx
  (tabs)/              ← Home · Settings (JS Tabs)
    _layout.tsx
    index.tsx          → HomeScreen
    settings.tsx       → @base/settings/settings
  memo/                ← sync 복사본 (편집 X, gitignore)
```

Feature 전용 앱(Chat, Auth, …)은 **각자 `apps/<name>/app/`** — base `app/`에 넣지 않음. Home에서 scheme / `router.push`로만 연결.

## Memo

- **소스:** `apps/memo/host/` (Git)
- **런타임:** `yarn sync:base-hosts` → `app/memo/`

## 새 feature를 base Stack에 붙일 때

1. `apps/<feature>/host/`
2. `host.routes.json` + `.gitignore` `app/<feature>/`
3. `app/_layout.tsx`에 `Stack.Screen`
