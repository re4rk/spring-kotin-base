# mobile

Expo 모노레포. **패키지 매니저: Yarn 1 (Classic) workspaces** — `yarn.lock` 커밋, `mobile/`에서 `npm install` 사용하지 않음.

```
mobile/
  apps/
    base/             @base/app-shell  ← 공통 Shell (Provider · Splash · Font)
    product/          @base/product    ← 제품 Expo 앱 (Home · 메모 · 채팅 …)
    auth/             @base/auth       ← 로그인 · 회원가입 (8083, scheme base-auth)
    memo/             @base/memo       ← 메모 (8084, scheme base-memo)
    dev/              @base/dev        ← Dev 카탈로그 (8082)
  packages/
    design-system/    @base/design-system
    ui/               @base/ui
    api/
      core/          @base/api-core — auth mock (TODO HTTP)
      gemini/        @base/api-gemini — Gemini 채팅
    native/           @base/native — haptics · linking · device (permissions TODO)
    utils/            @base/utils — format · validate · log · storage
    store/            @base/store — auth + global config (Zustand)
```

## UI 방향

**시스템 UI(`@expo/ui`) 최대화 + DS 토큰으로 브랜드 통일.**  
원칙·체크리스트·패키지 구성 → [`docs/README.md`](./docs/README.md) · [package-architecture.md](./docs/package-architecture.md).

## 화면 회전

`apps/*/app.json` — `orientation: "default"` + iOS 4방향 `infoPlist`.  
**네이티브 반영**은 dev client / `expo prebuild` 후 **재빌드**가 필요할 수 있습니다 (Expo Go는 호스트 앱 설정을 따를 수 있음).  
반응형 분기: `useLayoutMetrics()` (`@base/design-system`).

## 실행 (Expo Go — **지금은 이것만**)

**Expo Go** = Metro가 JS 번들을 serving → 기기/시뮬레이터의 **Expo Go 앱**이 `exp://…`로 로드.  
`eas build` / TestFlight / 스토어 APK 와 **별개**이며, Go만 쓸 때는 **빌드 불필요**.

```bash
cd mobile
yarn install
yarn start              # QR 또는 i/a → Expo Go / 시뮬레이터
yarn android            # 에뮬/기기 (Metro 8081 사용 중이면 포트 분리 또는 기존 Metro에 `a`)
yarn lint
yarn typecheck
```

| 연결 | 방법 |
|------|------|
| 같은 Wi‑Fi | `yarn start` → QR / `exp://LAN` |
| **다른 네트워크·원격** | `yarn start:tunnel` → QR (`exp://…` 터널 URL, PC Metro는 로컬에서 계속 돌아감) |

Expo Go 앱 설치 후 QR 스캔. 터널은 Expo 계정 로그인을 묻는 경우가 있습니다 (`yarn eas login`과 동일 계정).

제품 `yarn start` · Memo `yarn start:memo` (8084) · Auth `yarn start:auth` (8083) · Dev `yarn start:dev` (8082).

## API URL · AI 채팅

`apps/product/.env.example` → `.env`

| 변수 | 용도 |
|------|------|
| `EXPO_PUBLIC_API_URL` | 백엔드 (TODO) |
| `EXPO_PUBLIC_GEMINI_API_KEY` | 탭 **채팅** — [Google AI Studio](https://aistudio.google.com/apikey) 무료 키. 없으면 mock |

EAS Update만 쓸 때는 expo.dev **Environment variables** (preview/production)에 동일 키 이름으로 등록.

## EAS Update (Expo Go · 로컬 Metro 없이 JS 배포)

JS·에셋을 Expo CDN에 올리고, **Expo Go**에서 expo.dev **Preview QR**로 연다 (`runtimeVersion` = `appVersion`).

```bash
cd mobile
yarn update:preview              # --auto → 최근 git 커밋 메시지를 update message로
# yarn update:production
# 커스텀 메시지: cd apps/product && yarn eas update --branch preview --environment preview --message "설명"
```

1. [expo.dev](https://expo.dev) → 프로젝트 **base** → **Updates** → 해당 업데이트 **Preview** QR  
2. 실기 **Expo Go** (SDK 57) · Expo 계정 로그인  
3. QR 스캔 — **Expo Go에 포함된 native만** 사용 가능 (커스텀 native는 dev client + build 필요)

로컬 핫 리로드는 여전히 `yarn start` / `yarn start:tunnel`.

## EAS Build (나중 — 스토어 / dev client)

`yarn eas build` — Expo Go와 별개의 standalone 또는 development client.
