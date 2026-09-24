# mobile

Expo 모노레포. **패키지 매니저: Yarn 1 (Classic) workspaces** — `yarn.lock` 커밋, `mobile/`에서 `npm install` 사용하지 않음.

```
mobile/
  apps/
    production/     @base/app   ← 일반 개발·실행
    dev/              @base/dev   (선택, standalone QA 클라이언트)
  packages/
    design-system/    @base/design-system
    ui/               @base/ui
    api/core/        @base/api-core — auth mock (TODO HTTP)
    native/           @base/native — haptics · linking · device (permissions TODO)
    utils/            @base/utils — format · validate · log · storage
    store/            @base/store — auth + global config (Zustand)
    dev-app/          @base/dev-app — /dev 데모 화면 (production에 포함)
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

`__DEV__` → **설정 → 컴포넌트 & 템플릿** → `/dev` · 하단 탭 **디자인 시스템** / **예시**.

## API URL

`apps/production/.env.example` → `.env`

## EAS (나중에 — dev client / 스토어)

| 목적 | 명령 |
|------|------|
| **일상 개발 (지금)** | `yarn start` + **Expo Go** |
| 스토어·TestFlight·커스텀 native | `yarn eas build` (dev client 또는 production) |

`app.json`의 `projectId`·`eas.json`은 **프로젝트 연결용**으로만 두고, Go만 쓸 때는 **`yarn eas build` 실행하지 않음**.

```bash
cd mobile/apps/production
yarn eas login   # 이미 로그인했다면 생략
# yarn eas build …  ← Expo Go만 쓸 때는 불필요
```
