import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { DevShellNavigator } from '@base/dev/dev';

/** Dev 카탈로그. 화면은 `@base/dev`에 있고, 셸 라우트는 이 네비게이터뿐이다. */
export default function DevLayout() {
  const router = useRouter();
  const onClose = useCallback(() => {
    if (router.canDismiss()) {
      router.dismiss();
      return;
    }
    router.replace('/');
  }, [router]);

  return <DevShellNavigator onClose={onClose} />;
}
