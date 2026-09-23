# mobile

Expo (managed) + TypeScript + Expo Router 스캐폴드입니다.  
모노레포에서 `frontend/`·`backend/`와 같은 레벨에 있습니다. `@base/api` 연동은 아직 없습니다.

iOS 26+에서는 [`expo-glass-effect`](https://docs.expo.dev/versions/latest/sdk/glass-effect/)로 **Liquid Glass** UI를 사용하고, 하단 탭은 [`NativeTabs`](https://docs.expo.dev/router/advanced/native-tabs/)로 시스템 Liquid Glass 탭 바를 사용합니다.

UI는 [`@base/mobile-design-system`](packages/design-system/) (토큰 · 테마 · Text/Button/Surface/Stack)과 [`@base/mobile-ui`](packages/ui/) (무한 스크롤 등 공용 컴포넌트)를 사용합니다. 공용 패키지는 `packages/*` workspace로, 추후 `apps/*`로 앱을 나눠도 동일하게 의존할 수 있습니다.

## 실행

```bash
cd mobile
npm install
npm start
npm run lint      # ESLint (eslint-config-expo)
npm run typecheck
```

그다음:

- `i` — iOS Simulator
- `a` — Android Emulator
- QR 코드 — Expo Go (실기기)

또는:

```bash
npm run ios
npm run android
npm run web
```

## API URL (나중용)

`.env.example`을 `.env`로 복사하세요.

| 환경 | `EXPO_PUBLIC_API_URL` |
|------|------------------------|
| iOS Simulator | `http://localhost:8080` |
| 실기기 / Android Emulator | `http://<Mac-LAN-IP>:8080` |

실기기에서는 Mac과 같은 Wi‑Fi에 있어야 하고, `localhost`는 기기 자신을 가리키므로 LAN IP를 써야 합니다.

## 앱 식별자

- name / slug: `base`
- iOS bundle / Android package: `com.ark.base`
