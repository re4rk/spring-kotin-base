import { ApiError } from '@base/api-core';

import type { ChatApi, ChatSendInput } from './types';

const DEFAULT_MODEL = 'gemini-3.6-flash';

const SYSTEM_PROMPT =
  'You are a helpful assistant in a mobile app. Reply concisely in Korean unless the user clearly prefers another language. Use plain text, no markdown headers.';

type GeminiPart = { text: string };

type GeminiContent = {
  role?: 'user' | 'model';
  parts: GeminiPart[];
};

type GeminiGenerateResponse = {
  candidates?: Array<{
    content?: { parts?: GeminiPart[] };
  }>;
  error?: { message?: string; code?: number; status?: string };
};

function mapTurnsToContents(messages: ChatSendInput['messages']): GeminiContent[] {
  return messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.text }],
  }));
}

function extractReply(data: GeminiGenerateResponse): string {
  const parts = data.candidates?.[0]?.content?.parts;
  const text = parts?.map((p) => p.text).join('').trim();
  if (text) {
    return text;
  }
  const apiMessage = data.error?.message;
  throw new ApiError(
    apiMessage ?? '모델이 빈 응답을 반환했습니다.',
    data.error?.status,
    typeof data.error?.code === 'number' ? data.error.code : undefined,
  );
}

export type GeminiChatApiConfig = {
  apiKey: string;
  model?: string;
};

/** Google Gemini REST — 무료 티어 (API 키 필요) */
export function createGeminiChatApi(config: GeminiChatApiConfig): ChatApi {
  const model = config.model ?? DEFAULT_MODEL;
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  return {
    provider: 'gemini',

    sendMessage: async (input: ChatSendInput): Promise<string> => {
      const key = config.apiKey.trim();
      if (!key) {
        throw new ApiError('Gemini API 키가 비어 있습니다.', 'INVALID_API_KEY', 400);
      }

      const url = `${endpoint}?key=${encodeURIComponent(key)}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: mapTurnsToContents(input.messages),
        }),
      });

      let body: GeminiGenerateResponse;
      try {
        body = (await res.json()) as GeminiGenerateResponse;
      } catch {
        throw new ApiError('Gemini 응답을 해석하지 못했습니다.', 'PARSE_ERROR', res.status);
      }

      if (!res.ok) {
        const message =
          body.error?.message ??
          `Gemini 요청 실패 (${res.status}). 키·할당량·모델명을 확인하세요.`;
        throw new ApiError(message, body.error?.status ?? 'GEMINI_ERROR', res.status);
      }

      return extractReply(body);
    },
  };
}
