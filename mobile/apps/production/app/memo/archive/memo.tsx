import { Redirect } from 'expo-router';

/** @deprecated `/memo/archive` 사용 */
export default function MemoArchiveMemoRedirect() {
  return <Redirect href="/memo/archive" />;
}
