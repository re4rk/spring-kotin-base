import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { MemoShellNavigator } from '@base/memo/memo';

/** Memo 미니앱. 내부 화면은 `@base/memo`에 있고, 셸 라우트는 이 네비게이터뿐이다. */
export default function MemoLayout() {
  const router = useRouter();
  const onClose = useCallback(() => {
    if (router.canDismiss()) {
      router.dismiss();
      return;
    }
    router.replace('/');
  }, [router]);

  return <MemoShellNavigator onClose={onClose} />;
}
