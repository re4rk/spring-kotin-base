/** Expo Router path when Dev hub is mounted under production (app/dev/). */
export const DEV_HUB_PATH = '/dev' as const;

export type DevRouter = {
  push: (href: string) => void;
};

export function isDevMenuEnabled() {
  return __DEV__;
}

export function navigateToDevHub(router: DevRouter) {
  router.push(DEV_HUB_PATH);
}
