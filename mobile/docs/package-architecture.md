# 모노레포 공통 패키지 구성

React Native / Expo 앱을 **모노레포(Yarn workspaces 등)** 로 만들 때, 아래 **5개 영역**을 내부 라이브러리로 미리 나누면 재사용·테스트·앱 간 일관성이 좋아집니다.

이 문서는 일반적인 모범 사례를 정리하고, **`mobile/` 레포(`@base/*` 워크스페이스)에서의 현재 상태·추천 이름·도입 순서**를 함께 적어 둡니다.

---

## 5가지 핵심 영역

### 1. UI / Design System

디자인 통일과 컴포넌트 재사용의 중심.

| 포함 | 예 |
|------|-----|
| Design tokens | color, typography, spacing, radius, shadow |
| Core primitives | `Button`, `Text`, `Surface`, `Input`, `Modal`, skeleton |
| Layout | `Stack`, `Spacer`, flex 래퍼 |
| (선택) 스타일 스택 | NativeWind, Restyle, Tamagui 등 |

**이 레포 방향:** Tailwind 계열 대신 **토큰 + `useTheme()`** (`@base/design-system`). 시스템 컨트rol은 `@expo/ui` → `@base/ui` `Native*`.

### 2. API / Network Client

서버 규약·페칭·에러 모델을 한곳에.

| 포함 | 예 |
|------|-----|
| HTTP base | base URL, timeout, 공통 에러 타입 |
| Auth interceptor | JWT 주입, refresh queue |
| Data fetching | TanStack Query 래퍼, endpoint별 hook |
| Types | OpenAPI/Swagger 생성 Request/Response |

### 3. Core Utilities

플랫폼 무관 순수 TS/JS.

| 포함 | 예 |
|------|-----|
| Formatters | 날짜, 통화, 전화번호 |
| Validators | Zod 스키마, 이메일·비밀번호 규칙 |
| Logger | dev / prod 분기, Sentry 연동 |
| Storage | AsyncStorage, MMKV, SecureStore 추상화 |

### 4. Bridge / Native Modules

RN에서 디바이스·OS 기능 추상화.

| 포함 | 예 |
|------|-----|
| Permissions | camera, photos, location, notifications |
| Device info | app version, device id, OS |
| Haptics | 공통 햅틱 API |
| Deep link | scheme, universal link 파싱 |

### 5. State / Auth Core

전역 상태·인증·설정.

| 포함 | 예 |
|------|-----|
| Auth | 로그인 여부, 토큰, 프로필 스냅샷 |
| Global config | dark mode, locale, 푸시 동의 |
| Persistence | MMKV 등 hydrate |

---

## 일반적인 패키지 이름 (참고)

| 패키지 | 역할 | 흔한 dependencies |
|--------|------|-------------------|
| `@repo/ui` | DS + 공통 UI | NativeWind, icon set |
| `@repo/api` | client, interceptor, query hooks | axios, `@tanstack/react-query` |
| `@repo/utils` | format, storage, zod | dayjs, zod, mmkv |
| `@repo/native` | permissions, linking, haptics | expo-* modules |
| `@repo/store` | auth, settings, persist | zustand |

---

## `mobile/` 에서의 매핑 (현재)

```
mobile/
  apps/
    base/                @base/base — 대표 진입 · EAS
    auth/                @base/auth
    memo/                @base/memo
    chat/                @base/chat
    photos/              @base/photos
    settings/            @base/settings
    dev/                 @base/dev
  packages/
    app-shell/           @base/app-shell       ← Expo Router Shell (Provider · Font)
    design-system/       @base/design-system   ← 영역 1 (토큰·프리미티브)
    ui/                  @base/ui              ← 영역 1 (패턴·Native*·inset)
    api/
      core/             @base/api-core             ← 영역 2 (에러·client·auth mock · TODO HTTP)
      gemini/           @base/api-gemini           ← 영역 2 (Gemini 채팅 REST)
    utils/               @base/utils           ← 영역 3 (format · validate · log · storage)
    native/              @base/native           ← 영역 4 (haptics · linking · device · permissions)
    store/               @base/store           ← 영역 5 (auth + global config)
```

| 영역 | `@base/*` | 상태 | 비고 |
|------|-----------|------|------|
| **1 UI / DS** | `@base/design-system`, `@base/ui` | **구축됨** | DS / UI 2패키지. `@base/ui`의 `Native*` = **@expo/ui 컨트rol** 래퍼 (영역 4 아님). → [ui-strategy.md](./ui-strategy.md), [patterns.md](./patterns.md) |
| **2 API** | `@base/api-core`, `@base/api-gemini` | **mock + Gemini** | core: auth in-memory · TODO HTTP. gemini: 채팅 REST · web `frontend/packages/api`와 엔드포인트·타입 공유(TODO) |
| **3 Utils** | `@base/utils` | **구축됨** | `format*` · Zod · `createLogger` · `createAsyncStorage`. README → `packages/utils` |
| **4 Native bridge** | `@base/native` | **초기** | 햅틱, deep link, device info. permissions TODO. **UI 패키지와 분리** |
| **5 Store / Auth** | `@base/store` | **구축됨** | Zustand `useAuthStore` + `useSettingsStore`. `signIn`/`signUp` → `@base/api-core` |

**의도적으로 넣지 않은 것**

- **Dev 카탈로그**는 `@base/dev` · **Shell**은 `@base/app-shell` (`packages/app-shell`) — Provider·Font만, **라우팅은 각 앱**.
- **Expo Router** `app/` 트리는 Metro **진입 앱**에 있어야 함. `@base/base` 호스트: 라우트 **`apps/<feature>/host/`** (Git) → `yarn sync:base-hosts`로 `app/<segment>` 복사 (gitignore). standalone은 `apps/<feature>/app/`.
- **NativeWind/Tamagui를 DS와 병행하지 않음** — 이중 테마·inset SSOT와 충돌하기 쉬움.

---

## `@base/*` 의존성 규칙 (전이 금지)

Yarn workspaces(npm과 동일하게)에는 Gradle **`api` / `implementation` 구분이 없습니다.**  
`node_modules`에 설치만 되어 있으면 TypeScript·Metro가 **다른 패키지 경유(transitive)로도 import가 “될 수”** 있습니다. 그건 Kotlin에서 `implementation`인데 우연히 classpath에 올라온 것과 비슷하고, **의도된 설계가 아닙니다.**

| Gradle (비유) | 이 레포 규칙 |
|---------------|--------------|
| `implementation(project(":api"))` — 내 코드에서만 사용 | **`import`하는 모든 `@base/*`를 그 패키지·앱의 `package.json`에 직접 선언** |
| `api(project(":api"))` — 내 API 표면에 노출 | `@base/store`가 `@base/api-core` 타입을 **re-export**할 때만 소비자가 `@base/api-core`를 추가 (가능하면 피하고 store 타입만 쓰기) |
| transitive로 upstream 타입 쓰기 | **금지** — `@base/chat`가 `@base/api-gemini`를 쓰면 **`@base/api-gemini`도 dependencies에 명시** |

**앱(`@base/base`, `@base/chat`, …)** — import하는 `@base/*`를 dependencies에 명시 (`@base/app-shell` 포함).  
Feature UI 공유 예: `@base/settings/settings`, `@base/memo/memo` (`@base/base` 탭).  
**패키지** — 예: `@base/ui` → `@base/design-system`만 직접 의존, `@base/utils`는 ui가 import하지 않으면 넣지 않음.

Expo 네이티브 모듈(`expo-image-picker` 등)은 **`@base/native` dependencies**에 두고, 앱은 `@base/native` + autolinking으로 충분 (앱 `package.json`에 중복 나열하지 않음).

---

## UI 레이어 (이 레포만의 쪼개기)

가이드의 단일 `@repo/ui` 대신 **역할 분리**:

| 패키지 | 책임 |
|--------|------|
| `@base/design-system` | tokens, theme, `Text`, `Button`, `Surface`, `Stack`, … |
| `@base/ui` | `ContentScreen`, `Section`, Form/Settings 레시피, `@expo/ui` `Native*`, inset SSOT |
| `@base/native` | `haptics`, `openExternalUrl`, `getDeviceSummary`, (TODO) permissions |

앱 화면은 보통 **DS + ui** import. OS 피드백·링크·권한은 **`@base/native`** (UI 컨trol과 별도).

```text
@expo/ui  ──► @base/ui Native*     (슬라이더·피커 등 UI 컨trol)
expo-haptics ──► @base/native      (햅틱·링킹·디바이스)
```

---

## 추천 도입 순서 (Dev → Production)

1. **`@base/api-core`** — ✅ mock auth · TODO HTTP  
   - `createClient`, Bearer, refresh queue, `EXPO_PUBLIC_API_URL`  
   - React Query provider는 **앱 `_layout`**, hook은 feature/screen 근처도 OK  

2. ~~**공유 utils**~~ → **`@base/utils`** (mobile/packages/utils)  

3. ~~**`@base/store`**~~ — ✅ auth + global config (토큰·refresh는 API 패키지와)  

4. ~~**`@base/native`**~~ — ✅ haptics · linking · device (permissions TODO)  
   - `@base/ui` `Native*`와 **역할 분리** 유지  

5. **Turborepo / Nx**  
   - 앱·패키지 수가 더 늘 때 빌드/캐시 최적화용. 지금은 Yarn workspaces로 충분  

---

## API 패키지 설계 메모

- 패키지 안에 **모든 `useGetX` hook**을 넣을 필요 없음.  
  - 패키지: client, error, query key factory, (선택) openapi types  
  - 앱/feature: 화면별 `useQuery` 조합  
- OpenAPI 생성 타입은 **백엔드 단일 소스** → web api / mobile api 동일 스키마 참조  

---

## 관련 문서

| 문서 | 내용 |
|------|------|
| [ui-strategy.md](./ui-strategy.md) | 시스템 UI + DS 브랜드, 레이어 다이어그램 |
| [patterns.md](./patterns.md) | ContentScreen, Section, Form/Settings 조합 |
| [roadmap-checklist.md](./roadmap-checklist.md) | UI·Native·Glass 등 진행 체크리스트 |
| [../README.md](../README.md) | 모노레포 디렉터리 개요 |
| [../packages/native/README.md](../packages/native/README.md) | `@base/native` bridge |
| [../packages/api/README.md](../packages/api/README.md) | `packages/api` 워크스페이스 개요 |
| [../packages/api/core/README.md](../packages/api/core/README.md) | `@base/api-core` mock auth |
| [../packages/api/gemini/README.md](../packages/api/gemini/README.md) | `@base/api-gemini` 채팅 |
| [../packages/utils/README.md](../packages/utils/README.md) | `@base/utils` API 요약 |
| [../packages/store/README.md](../packages/store/README.md) | `@base/store` |
