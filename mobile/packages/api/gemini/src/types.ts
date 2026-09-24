export type ChatRole = 'user' | 'assistant';

export type ChatTurn = {
  role: ChatRole;
  text: string;
};

export type ChatSendInput = {
  messages: ChatTurn[];
};

export type ChatProvider = 'mock' | 'gemini';

export type ChatApi = {
  readonly provider: ChatProvider;
  sendMessage(input: ChatSendInput): Promise<string>;
};
