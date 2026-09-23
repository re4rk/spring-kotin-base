# mobile

Expo 모노레포.

```
mobile/
  apps/
    production/     @base/mobile-app   — 프로덕션
    dev/              @base/mobile-dev   — Dev·QA 전용 (독립 실행)
  packages/
    design-system/    @base/mobile-design-system
    ui/               @base/mobile-ui
    dev-app/          @base/mobile-dev-app — 데모 화면 (dev + 다른 앱에서 재사용)
```

## 실행

```bash
cd mobile
npm install

npm start              # production
npm run start:dev      # dev 클라이언트 (Dev 허브)

npm run lint
npm run typecheck
```

## Production → Dev

`__DEV__`에서 **설정 → Developer app**은 `base-dev://` scheme으로 **`apps/dev`** 를 엽니다.  
Dev 앱을 시뮬레이터에 한 번 설치(`npm run start:dev` → Run)해 두어야 합니다.

다른 Expo 앱도 `@base/mobile-dev-app`을 의존하고 `openDevApp()` 또는 `getDevMenuItems('/dev')` + 라우트 re-export로 같은 데모를 붙일 수 있습니다.

## API URL

`apps/production/.env.example` → `.env`
