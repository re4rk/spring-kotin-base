export type ChatRole = 'user' | 'assistant';

export type ChatTurn = {
  role: ChatRole;
  text: string;
};

export type ChatSendInput = {
  messages: ChatTurn[];
};

export type ChatStreamHandlers = {
  /** 이번 청크 · 누적 전체 텍스트 */
  onDelta: (chunk: string, accumulated: string) => void;
};

export type ChatProvider = 'mock' | 'gemini';

export type ChatApi = {
  readonly provider: ChatProvider;
  /** 한 번에 전체 응답 (내부적으로 스트림을 모을 수 있음) */
  sendMessage(input: ChatSendInput): Promise<string>;
  /** SSE 스트림 — Gemini `streamGenerateContent`, mock은 타이핑 시뮬레이션 */
  sendMessageStream(input: ChatSendInput, handlers: ChatStreamHandlers): Promise<string>;
};
