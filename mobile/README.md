# mobile

Expo (managed) + TypeScript + Expo Router 스캐폴드입니다.  
모노레포에서 `frontend/`·`backend/`와 같은 레벨에 있습니다. `@base/api` 연동은 아직 없습니다.

## 실행

```bash
cd mobile
npm install
npm start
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
