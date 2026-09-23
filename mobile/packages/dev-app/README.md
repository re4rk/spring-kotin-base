# @base/mobile-dev-app

공용 **Dev 데모 화면** 패키지입니다. UI는 `@base/mobile-ui` · `@base/mobile-design-system`을 사용합니다.

## Standalone Dev 클라이언트

```bash
cd mobile
npm run start:dev    # apps/dev (@base/mobile-dev)
```

## 다른 프로덕션 앱에서 Dev 클라이언트 열기

```tsx
import { isDevMenuEnabled, openDevApp } from '@base/mobile-dev-app';

{isDevMenuEnabled() ? (
  <SettingsRow label="Developer" onPress={() => void openDevApp()} />
) : null}
```

`openDevApp()`은 `base-dev://` URL scheme으로 **`apps/dev`** 앱을 띄웁니다. 시뮬레이터에서는 Dev 앱을 한 번 빌드/실행해 두어야 합니다.

## 다른 앱에 데모 라우트 임베드 (선택)

1. `"@base/mobile-dev-app": "*"` 의존성 추가  
2. `getDevMenuItems('/dev')`로 경로 prefix 지정  
3. `app/dev/*.tsx`에서 화면 re-export (과거 production 패턴)
