import { Redirect } from 'expo-router';

import { MEMO_ROUTES } from './routes';

export function MemoAppIndexRedirect() {
  return <Redirect href={MEMO_ROUTES.archive} />;
}

/** @deprecated `{MEMO_ROUTES.archive}` 사용 */
export function MemoArchiveMemoRedirect() {
  return <Redirect href={MEMO_ROUTES.archive} />;
}
