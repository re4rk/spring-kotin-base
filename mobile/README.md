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

## UI 방향

**시스템 UI(`@expo/ui`) 최대화 + DS 토큰으로 브랜드 통일.**  
원칙·체크리스트·최종 목표 → [`docs/README.md`](./docs/README.md).

## 실행

```bash
cd mobile
npm install
npm start              # production 하나면 충분
npm run android        # 에뮬/기기 (Metro 8081 사용 중이면 포트 분리 또는 기존 Metro에 `a`)
npm run lint
npm run typecheck
```

`__DEV__` → **설정 → 컴포넌트 & 템플릿** → `/dev` (디자인 · 폼 · 설정 · 메뉴 · 네이티브 UI).

## API URL

`apps/production/.env.example` → `.env`
