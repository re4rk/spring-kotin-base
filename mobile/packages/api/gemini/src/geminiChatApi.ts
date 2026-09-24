import { ApiError } from '@base/api-core';

import {
  assertGeminiOk,
  buildGeminiRequestBody,
  readGeminiSseResponse,
} from './geminiStream';
import type { ChatApi, ChatSendInput, ChatStreamHandlers } from './types';

const DEFAULT_MODEL = 'gemini-3.6-flash';

const SYSTEM_PROMPT =
  'You are a helpful assistant in a mobile app. Reply concisely in Korean unless the user clearly prefers another language. Use plain text, no markdown headers.';

export type GeminiChatApiConfig = {
  apiKey: string;
  model?: string;
};

async function geminiStreamRequest(
  config: GeminiChatApiConfig,
  input: ChatSendInput,
  handlers: ChatStreamHandlers,
): Promise<string> {
  const key = config.apiKey.trim();
  if (!key) {
    throw new ApiError('Gemini API 키가 비어 있습니다.', 'INVALID_API_KEY', 400);
  }

  const model = config.model ?? DEFAULT_MODEL;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${encodeURIComponent(key)}`;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(buildGeminiRequestBody(input, SYSTEM_PROMPT)),
  });

  await assertGeminiOk(res);

  let accumulated = '';
  await readGeminiSseResponse(res, (piece) => {
    accumulated += piece;
    handlers.onDelta(piece, accumulated);
  });

  if (!accumulated.trim()) {
    throw new ApiError('모델이 빈 응답을 반환했습니다.', 'EMPTY_RESPONSE', 200);
  }

  return accumulated;
}

/** Google Gemini REST — 무료 티어 (API 키 필요) */
export function createGeminiChatApi(config: GeminiChatApiConfig): ChatApi {
  return {
    provider: 'gemini',

    sendMessageStream: (input, handlers) => geminiStreamRequest(config, input, handlers),

    sendMessage: async (input) => {
      let result = '';
      await geminiStreamRequest(config, input, {
        onDelta: (_chunk, accumulated) => {
          result = accumulated;
        },
      });
      return result;
    },
  };
}
