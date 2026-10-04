import { useRouter } from 'expo-router';
import { useCallback } from 'react';

import { MemoCloseTabScreen } from '@base/memo/memo';

export default function MemoCloseTabRoute() {
  const router = useRouter();

  const onClose = useCallback(() => {
    if (router.canDismiss()) {
      router.dismiss();
      return;
    }
    router.dismissAll();
    router.replace('/(tabs)');
  }, [router]);

  return <MemoCloseTabScreen onClose={onClose} />;
}
