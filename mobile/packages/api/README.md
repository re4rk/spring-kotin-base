# packages/api

백엔드·외부 API 클라이언트를 **도메인별 워크스페이스**로 나눕니다.

| 패키지 | npm name | 역할 |
|--------|----------|------|
| `core/` | `@base/api-core` | 공통 에러·HTTP client(TODO)·auth mock |
| `gemini/` | `@base/api-gemini` | Gemini 채팅 REST |

앱은 사용하는 패키지를 `package.json`에 **직접** 선언합니다 (전이 의존 금지).
