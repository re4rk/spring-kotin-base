import { openExternalUrl } from '@base/native';

/** Memo 앱 (`@base/memo`) — Archive · Add · Search */
export const MEMO_APP_URL = 'base-memo://' as const;

export function openMemoApp(): Promise<boolean> {
  return openExternalUrl(MEMO_APP_URL);
}
