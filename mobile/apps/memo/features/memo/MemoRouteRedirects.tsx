import { Redirect } from 'expo-router';

import { MEMO_ROUTES, MEMO_TAB_ROUTES } from './routes';

export function MemoAppIndexRedirect() {
  return <Redirect href={MEMO_ROUTES.archive} />;
}

export function MemoTabIndexRedirect() {
  return <Redirect href={MEMO_TAB_ROUTES.archive} />;
}

/** @deprecated `{MEMO_ROUTES.archive}` 사용 */
export function MemoArchiveMemoRedirect() {
  return <Redirect href={MEMO_ROUTES.archive} />;
}

export function MemoTabArchiveMemoRedirect() {
  return <Redirect href={MEMO_TAB_ROUTES.archive} />;
}
