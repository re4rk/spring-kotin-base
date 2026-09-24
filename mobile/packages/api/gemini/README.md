# @base/api-gemini

Google **Gemini** REST 채팅 클라이언트. API 키 없을 때는 mock 폴백.

```ts
import { createChatApi } from '@base/api-gemini';

const chat = createChatApi({
  provider: 'gemini',
  apiKey: process.env.EXPO_PUBLIC_GEMINI_API_KEY!,
});
await chat.sendMessage({ messages: [{ role: 'user', text: '안녕' }] });
```

공통 HTTP·auth는 `@base/api-core`.
