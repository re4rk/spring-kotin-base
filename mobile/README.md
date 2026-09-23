# mobile

Expo 모노레포.

```
mobile/
  apps/
    production/     @base/mobile-app   ← 일반 개발·실행
    dev/              @base/mobile-dev   (선택, standalone QA 클라이언트)
  packages/
    design-system/    @base/mobile-design-system
    ui/               @base/mobile-ui
    dev-app/          @base/mobile-dev-app — /dev 데모 화면 (production에 포함)
```

## 실행

```bash
cd mobile
npm install
npm start              # production 하나면 충분
npm run lint
npm run typecheck
```

`__DEV__` → **설정 → 컴포넌트 & 템플릿** → `/dev` 목록 (디자인 · 폼 · 설정).

## API URL

`apps/production/.env.example` → `.env`
