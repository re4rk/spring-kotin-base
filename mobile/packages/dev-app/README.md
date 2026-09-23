# @base/mobile-dev-app

공용 **데모 화면** 패키지 (디자인 컴포넌트 · 폼 · 설정 템플릿).  
**같은 Expo 앱 안**에서 `/dev` 라우트로 열도록 설계했습니다.

## Production 연동 (기본)

`apps/production/app/dev/*` — 화면 re-export.

설정 등에서:

```tsx
import { isDevMenuEnabled, navigateToDevHub } from '@base/mobile-dev-app';

{isDevMenuEnabled() ? (
  <SettingsRow label="컴포넌트 & 템플릿" onPress={() => navigateToDevHub(router)} />
) : null}
```

## Dev 메뉴 (4)

- `/dev/design-components` — 디자인 컴포넌트
- `/dev/form` — 폼 템플릿
- `/dev/settings` — 설정 템플릿
- `/dev/menu` — 오버레이 메뉴 (수정 · 삭제)

## Standalone `apps/dev` (선택)

별도 Expo 앱이 필요할 때만 `npm run start:dev`. 일반 개발은 production 하나면 됩니다.
