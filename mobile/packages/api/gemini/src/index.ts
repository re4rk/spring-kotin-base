import { mockChatApi as defaultChatApi } from './mockChatApi';

export { createChatApi, type CreateChatApiConfig } from './createChatApi';
export { createGeminiChatApi, type GeminiChatApiConfig } from './geminiChatApi';
export { mockChatApi } from './mockChatApi';
export type {
  ChatApi,
  ChatProvider,
  ChatRole,
  ChatSendInput,
  ChatStreamHandlers,
  ChatTurn,
} from './types';

/** 기본: mock — 앱에서 `createChatApi` + env로 Gemini 연결 */
export const chatApi = defaultChatApi;
