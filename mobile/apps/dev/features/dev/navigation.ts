/** `@base/dev` 앱 — 디자인 시스템 탭 */
export const DEV_HUB_PATH = '/(tabs)/design-system' as const;

export type DevRouter = {
  push: (href: string) => void;
};

export function isDevMenuEnabled() {
  return __DEV__;
}

export function navigateToDevHub(router: DevRouter) {
  router.push(DEV_HUB_PATH);
}
