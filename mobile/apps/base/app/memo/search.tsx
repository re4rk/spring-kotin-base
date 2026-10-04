import { useRouter } from 'expo-router';

import { SearchScreen } from '@base/memo/memo';

export default function MemoSearchRoute() {
  const router = useRouter();
  return <SearchScreen onOpenArchive={() => router.push('/memo/archive')} />;
}
