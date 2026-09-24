import { createContext, useContext, type ReactNode } from 'react';
import { useTheme } from '@base/mobile-design-system';

import { resolveScreenInsets, type ScreenInsets } from './screenInsets';

const ScreenInsetsContext = createContext<ScreenInsets | null>(null);

export function ScreenInsetsProvider({
  value,
  children,
}: {
  value: ScreenInsets;
  children: ReactNode;
}) {
  return (
    <ScreenInsetsContext.Provider value={value}>{children}</ScreenInsetsContext.Provider>
  );
}

/** ContentScreen 트리 inset. Provider 밖이면 `x6` content 기준 fallback. */
export function useScreenInsets(): ScreenInsets {
  const theme = useTheme();
  const ctx = useContext(ScreenInsetsContext);
  return ctx ?? resolveScreenInsets(theme, 'x6');
}
