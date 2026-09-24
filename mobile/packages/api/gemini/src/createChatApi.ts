import { createGeminiChatApi } from './geminiChatApi';
import { mockChatApi } from './mockChatApi';
import type { ChatApi } from './types';

export type CreateChatApiConfig =
  | { provider: 'mock' }
  | { provider: 'gemini'; apiKey: string; model?: string };

export function createChatApi(config: CreateChatApiConfig): ChatApi {
  if (config.provider === 'gemini') {
    const key = config.apiKey.trim();
    if (!key) {
      return mockChatApi;
    }
    return createGeminiChatApi({ apiKey: key, model: config.model });
  }
  return mockChatApi;
}
