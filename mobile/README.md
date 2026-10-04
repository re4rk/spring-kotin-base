# mobile

Expo 모노레포. **패키지 매니저: Yarn 1 (Classic) workspaces** — `yarn.lock` 커밋, `mobile/`에서 `npm install` 사용하지 않음.

```
mobile/
  apps/
    base/             @base/base       ← 대표 진입 · EAS · 앱 허브 (8081, scheme base)
    auth/             @base/auth
    memo/             @base/memo
    chat/             @base/chat
    photos/           @base/photos
    settings/         @base/settings
    dev/              @base/dev
  packages/
    app-shell/        @base/app-shell  ← Provider · Splash · Font (feature 앱 공유)
    design-system/    @base/design-system
    ui/               @base/ui
    api/ …            native · utils · store
```

## UI 방향

**시스템 UI(`@expo/ui`) 최대화 + DS 토큰으로 브랜드 통일.**  
원칙·체크리스트 → [`docs/README.md`](./docs/README.md) · [package-architecture.md](./docs/package-architecture.md).

## 실행

**EAS development build** (`expo-dev-client`) — `@base/base` 기본. 최초 1회 네이티브 빌드:

```bash
cd mobile/apps/base && yarn eas login   # 1회
yarn build:dev:ios      # 또는 build:dev:android (mobile/에서)
```

설치 후 Metro:

```bash
cd mobile
yarn install
yarn start              # --dev-client · 8081
yarn start:chat         # apps/chat/.env
yarn start:auth
yarn start:memo
yarn start:photos
yarn start:settings
yarn start:dev
yarn lint
yarn typecheck
```

`@base/base` 홈에서 feature 앱 scheme 딥링크. persist·세션은 앱별 sandbox (공유 TODO).

Expo Go만 쓰려면 `apps/base`에서 `expo start --port 8081` (Go 전용; dev client 네이티브 모듈과 맞지 않을 수 있음).

Web은 `app.json` **`output: single`** (static SSR λ 번들 없음).

## API · Gemini

`apps/chat/.env.example` → `apps/chat/.env`

## EAS Update

`apps/base` (`@base/base`, slug **base**).

```bash
cd mobile
yarn update:preview
```
