import { Redirect } from 'expo-router';

import { MEMO_ROUTES } from '@/features/memo';

export default function MemoAppIndex() {
  return <Redirect href={MEMO_ROUTES.archive} />;
}
