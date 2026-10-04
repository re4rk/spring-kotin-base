import { Redirect } from 'expo-router';

import { MEMO_ROUTES } from '@/features/memo';

/** @deprecated `{MEMO_ROUTES.archive}` 사용 */
export default function MemoArchiveMemoRedirect() {
  return <Redirect href={MEMO_ROUTES.archive} />;
}
