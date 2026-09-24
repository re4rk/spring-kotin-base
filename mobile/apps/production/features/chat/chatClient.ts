import { createChatApi } from '@base/api-gemini';

const geminiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY?.trim();

export const chatApi = geminiKey
  ? createChatApi({ provider: 'gemini', apiKey: geminiKey })
  : createChatApi({ provider: 'mock' });
