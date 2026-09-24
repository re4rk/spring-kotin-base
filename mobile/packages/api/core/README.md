# @base/api-core

모바일 API 레이어. **현재 auth는 in-memory mock**이며, HTTP 연동은 TODO입니다.

## Auth (mock)

```ts
import { authApi, ApiError } from '@base/api-core';

await authApi.register({ email, name, password });
const tokens = await authApi.login({ email, password });
const user = await authApi.me(tokens.accessToken);
```

시드 계정: `demo@example.com` / `demo1234`

## TODO

- `createClient` + `EXPO_PUBLIC_API_URL`
- login / register / refresh / me → 실제 백엔드
- OpenAPI 타입 공유 (web `frontend` `@base/api`와 동일 스키마)

`@base/store`의 `signIn` / `signUp`이 이 패키지를 호출한 뒤 세션을 persist합니다.
