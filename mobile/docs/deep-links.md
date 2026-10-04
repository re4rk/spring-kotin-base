# Deep link · Screen name

내비게이션 SSOT는 **파일 경로가 아니라 링크 문자열** (`toss://stock/detail` 과 동일 패턴).

## `@base/base` (scheme `base`)

| Screen | Link |
|--------|------|
| Home | `base://home` |
| Settings | `base://settings` |

코드: `@base/native` → `BaseLink`, `navigateBaseDeepLink(router, url)` (앱 **내부** 탭만).

## Feature standalone (별도 Expo 앱)

| App | Link |
|-----|------|
| Auth · login | `base-auth://login` |
| Memo | `base-memo://` |
| Memo · Archive | `base-memo://archive` |
| Memo · Add | `base-memo://add` |
| Memo · Search | `base-memo://search` |
| Chat | `base-chat://` |
| … | `FeatureLink` in `@base/native` |

앱 간: `openExternalUrl(FeatureLink.memoStandalone)` (`@base/native`).

Memo Close → `openExternalUrl(BaseLink.home)`.

## 구현 위치

- 링크 상수 · path 변환: `packages/native/src/deepLinks.ts`
- base Home: `apps/base/features/appLinks.ts` (`openMemoApp`, …)

Universal Link는 추후 `associatedDomains` + 동일 path 규칙으로 확장.
