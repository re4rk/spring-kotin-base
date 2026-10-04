/** Expo Router path when Dev hub is mounted under production (app/dev/). */
/** Dev 진입 — 하단 탭(디자인 시스템) 기본 */
export const DEV_HUB_PATH = '/dev/(tabs)/design-system' as const;

export type DevRouter = {
  push: (href: string) => void;
};

export function isDevMenuEnabled() {
  return __DEV__;
}

export function navigateToDevHub(router: DevRouter) {
  router.push(DEV_HUB_PATH);
}
