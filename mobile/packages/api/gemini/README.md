# @base/api-gemini

Google **Gemini** REST 채팅 클라이언트. API 키 없을 때는 mock 폴백.

```ts
import { createChatApi } from '@base/api-gemini';

const chat = createChatApi({
  provider: 'gemini',
  apiKey: process.env.EXPO_PUBLIC_GEMINI_API_KEY!,
});
await chat.sendMessageStream(
  { messages: [{ role: 'user', text: '안녕' }] },
  { onDelta: (chunk, full) => console.log(chunk, full) },
);
```

Gemini는 REST `streamGenerateContent?alt=sse` 로 스트리밍합니다. RN에서 `fetch` body reader가 없으면 응답 전체를 한 번에 파싱하는 폴백을 씁니다.

공통 HTTP·auth는 `@base/api-core`.
