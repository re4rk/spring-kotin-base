import { ApiError } from '@base/api-core';

import type { ChatSendInput } from './types';

export type GeminiGenerateChunk = {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string }> };
  }>;
  error?: { message?: string; code?: number; status?: string };
};

export function buildGeminiRequestBody(input: ChatSendInput, systemPrompt: string) {
  return {
    systemInstruction: { parts: [{ text: systemPrompt }] },
    contents: input.messages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.text }],
    })),
  };
}

export function extractTextDelta(chunk: GeminiGenerateChunk): string {
  const parts = chunk.candidates?.[0]?.content?.parts;
  if (!parts?.length) {
    return '';
  }
  return parts.map((p) => p.text ?? '').join('');
}

function parseSsePayload(line: string): GeminiGenerateChunk | null {
  const trimmed = line.trim();
  if (!trimmed.startsWith('data:')) {
    return null;
  }
  const payload = trimmed.slice(5).trim();
  if (!payload || payload === '[DONE]') {
    return null;
  }
  try {
    return JSON.parse(payload) as GeminiGenerateChunk;
  } catch {
    return null;
  }
}

function feedSseLines(buffer: string, onChunk: (chunk: GeminiGenerateChunk) => void): string {
  const lines = buffer.split('\n');
  const remainder = lines.pop() ?? '';
  for (const line of lines) {
    const parsed = parseSsePayload(line);
    if (parsed) {
      onChunk(parsed);
    }
  }
  return remainder;
}

/** Gemini `streamGenerateContent?alt=sse` — RN fetch `body.getReader()` 또는 전체 텍스트 폴백 */
export async function readGeminiSseResponse(
  res: Response,
  onDelta: (piece: string) => void,
): Promise<void> {
  const handleChunk = (json: GeminiGenerateChunk) => {
    const piece = extractTextDelta(json);
    if (piece) {
      onDelta(piece);
    }
  };

  const body = res.body as { getReader?: () => ReadableStreamDefaultReader<Uint8Array> } | null;
  if (body?.getReader) {
    const reader = body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      buffer += decoder.decode(value, { stream: true });
      buffer = feedSseLines(buffer, handleChunk);
    }
    if (buffer.trim()) {
      feedSseLines(`${buffer}\n`, handleChunk);
    }
    return;
  }

  const text = await res.text();
  feedSseLines(`${text}\n`, handleChunk);
}

export async function assertGeminiOk(res: Response): Promise<void> {
  if (res.ok) {
    return;
  }
  let message = `Gemini 요청 실패 (${res.status}).`;
  try {
    const body = (await res.json()) as GeminiGenerateChunk;
    message = body.error?.message ?? message;
  } catch {
    // ignore
  }
  throw new ApiError(message, 'GEMINI_ERROR', res.status);
}
