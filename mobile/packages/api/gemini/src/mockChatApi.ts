import type { ChatApi, ChatSendInput, ChatStreamHandlers } from './types';

const MOCK_LATENCY_MS = 450;

function delay(ms = MOCK_LATENCY_MS): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function lastUserText(input: ChatSendInput): string {
  for (let i = input.messages.length - 1; i >= 0; i -= 1) {
    const msg = input.messages[i];
    if (msg?.role === 'user') {
      return msg.text.trim();
    }
  }
  return '';
}

async function mockReplyText(input: ChatSendInput): Promise<string> {
  await delay();
  const text = lastUserText(input);
    const lower = text.toLowerCase();

    if (/api\s*key|gemini|키|무료/.test(text) || lower.includes('api')) {
      return [
        '무료 AI는 Google Gemini API를 씁니다.',
        '',
        '1. [Google AI Studio](https://aistudio.google.com/apikey)에서 API 키 발급 (무료 할당량)',
        '2. `apps/production/.env`에 `EXPO_PUBLIC_GEMINI_API_KEY=…` 추가',
        '3. Metro 재시작 (`yarn start`)',
        '',
        'EAS Update만 쓸 때는 expo.dev → Project → Environment variables (preview)에 같은 이름으로 등록하세요.',
      ].join('\n');
    }

    if (!text) {
      return '메시지를 입력해 주세요.';
    }

    if (/^(안녕|hello|hi)\b/i.test(text)) {
      return '안녕하세요! 지금은 mock 모드예요. Gemini API 키를 넣으면 실제 AI가 답합니다. "API 키"라고 물어보시면 설정 방법을 알려드릴게요.';
    }

  return `mock 응답: "${text.slice(0, 120)}${text.length > 120 ? '…' : ''}" — 실제 AI를 쓰려면 EXPO_PUBLIC_GEMINI_API_KEY를 설정해 주세요.`;
}

async function streamMockText(full: string, handlers: ChatStreamHandlers): Promise<string> {
  let accumulated = '';
  for (const char of full) {
    await delay(12);
    accumulated += char;
    handlers.onDelta(char, accumulated);
  }
  return accumulated;
}

/** API 키 없을 때 — Gemini 연동 안내 + 간단 응답 */
export const mockChatApi: ChatApi = {
  provider: 'mock',

  sendMessage: (input) => mockReplyText(input),

  sendMessageStream: async (input, handlers) => {
    const full = await mockReplyText(input);
    return streamMockText(full, handlers);
  },
};
