# @base/dev-app

공용 **데모 화면** 패키지 (디자인 컴포넌트 · 폼 · 설정 템플릿).  
**`@base/base`** Expo 앱 안에서 `/dev` 라우트로 열도록 설계했습니다.

## 연동

`apps/base/app/dev/*` — 화면 re-export.

설정 등에서:

```tsx
import { isDevMenuEnabled, navigateToDevHub } from '@base/dev-app';

{isDevMenuEnabled() ? (
  <SettingsRow label="컴포넌트 & 템플릿" onPress={() => navigateToDevHub(router)} />
) : null}
```

## Dev 메뉴 (4)

- `/dev/design-components` — 디자인 컴포넌트
- `/dev/form` — 폼 템플릿
- `/dev/settings` — 설정 템플릿
- `/dev/menu` — 오버레이 메뉴 (수정 · 삭제)
