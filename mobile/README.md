# mobile

Expo 모노레포. **패키지 매니저: Yarn 1 (Classic) workspaces** — `yarn.lock` 커밋, `mobile/`에서 `npm install` 사용하지 않음.

```
mobile/
  apps/
    base/             @base/app-shell  ← 공통 Shell
    launcher/         @base/launcher   ← 앱 허브 · EAS Update (8081, scheme base)
    auth/             @base/auth       ← 로그인 (8083, base-auth)
    memo/             @base/memo       ← 메모 (8084, base-memo)
    chat/             @base/chat       ← Gemini 채팅 (8085, base-chat)
    photos/           @base/photos     ← 사진 (8086, base-photos)
    settings/         @base/settings   ← 설정 (8087, base-settings)
    dev/              @base/dev        ← Dev 카탈로그 (8082, base-dev)
  packages/
    design-system/    @base/design-system
    ui/               @base/ui
    api/
      core/          @base/api-core
      gemini/        @base/api-gemini
    native/           @base/native
    utils/            @base/utils
    store/            @base/store
```

## UI 방향

**시스템 UI(`@expo/ui`) 최대화 + DS 토큰으로 브랜드 통일.**  
원칙·체크리스트·패키지 구성 → [`docs/README.md`](./docs/README.md) · [package-architecture.md](./docs/package-architecture.md).

## 실행 (Expo Go)

```bash
cd mobile
yarn install
yarn start              # @base/launcher (8081)
yarn start:chat         # Gemini — apps/chat/.env
yarn start:auth
yarn start:memo
yarn start:photos
yarn start:settings
yarn start:dev
yarn lint
yarn typecheck
```

런cher에서 각 앱 scheme으로 딥링크 (`base-chat://` 등). 앱별 persist·세션은 sandbox 분리 (공유 TODO).

## API URL · AI 채팅

`apps/chat/.env.example` → `apps/chat/.env`

| 변수 | 용도 |
|------|------|
| `EXPO_PUBLIC_API_URL` | 백엔드 (TODO) |
| `EXPO_PUBLIC_GEMINI_API_KEY` | `@base/chat` |

## EAS Update

`apps/launcher` — expo.dev 프로젝트 **base** (기존 product 이전).

```bash
cd mobile
yarn update:preview
# cd apps/launcher && yarn eas update ...
```

로컬 Metro: `yarn start` / `yarn start:tunnel`.
