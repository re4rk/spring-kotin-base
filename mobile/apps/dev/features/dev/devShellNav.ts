import { createContext, useCallback, useContext } from 'react';
import { useRouter } from 'expo-router';

export type DevShellNav = {
  open: (href: string) => void;
  back: () => void;
};

export const DevShellNavContext = createContext<DevShellNav | null>(null);

export function useDevShellNav() {
  return useContext(DevShellNavContext);
}

/** 셸에 임베드되면 내부 스택을 닫고, 단독 앱이면 Expo Router를 닫는다. */
export function useDevBack() {
  const shell = useDevShellNav();
  const router = useRouter();
  return useCallback(() => {
    if (shell) {
      shell.back();
      return;
    }
    router.back();
  }, [router, shell]);
}
