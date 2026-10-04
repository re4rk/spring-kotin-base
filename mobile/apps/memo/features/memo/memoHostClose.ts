import type { Router } from 'expo-router';

/** `@base/base` Stack `/memo` — Close 탭에서 Home으로, Memo 재진입 방지 */
export function closeMemoHost(router: Pick<Router, 'canDismiss' | 'dismiss' | 'dismissAll' | 'replace'>) {
  if (router.canDismiss()) {
    router.dismiss();
    return;
  }
  router.dismissAll();
  router.replace('/(tabs)');
}
