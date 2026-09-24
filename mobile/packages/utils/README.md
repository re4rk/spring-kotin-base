# @base/mobile-utils

앱 전역 **순수 유틸** (포맷 · Zod 검증 · 로거 · storage 추상화). React UI에 의존하지 않습니다.

## 사용

```tsx
import {
  createAsyncStorage,
  createLogger,
  emailSchema,
  formatCurrency,
  formatDate,
  formatPhoneKR,
  passwordSchema,
} from '@base/mobile-utils';

formatDate(new Date(), { dateStyle: 'long' });
formatCurrency(12900);
formatPhoneKR('01012345678');

emailSchema.parse('user@example.com');

const log = createLogger('Auth');
log.debug('token refreshed');

const storage = createAsyncStorage({ keyPrefix: '@base/app/' });
await storage.setItem('onboardingDone', '1');
```

## Storage

`createAsyncStorage`는 peer **`@react-native-async-storage/async-storage`** 가 필요합니다. 앱 `package.json`에 설치하거나 `createAsyncStorage({ storage: myBackend })`로 주입합니다.

## 의존성

| 영역 | 패키지 |
|------|--------|
| 검증 | `zod` (dependencies) |
| 날짜/통화 | `Intl` (내장) |
| Storage | `@react-native-async-storage/async-storage` (peer, optional) |

상위 구조 → [`docs/package-architecture.md`](../../docs/package-architecture.md).
