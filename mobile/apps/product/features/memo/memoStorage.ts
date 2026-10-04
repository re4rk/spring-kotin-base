import { createAsyncStorage } from '@base/utils';

const storage = createAsyncStorage({ keyPrefix: '@base/product/memo/' });

const MEMO_BODY_KEY = 'body';

export async function readMemoBody(): Promise<string> {
  return (await storage.getItem(MEMO_BODY_KEY)) ?? '';
}

export async function writeMemoBody(body: string): Promise<void> {
  await storage.setItem(MEMO_BODY_KEY, body);
}
