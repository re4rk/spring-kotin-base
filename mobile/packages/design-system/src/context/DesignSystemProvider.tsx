import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';

import { getTheme, type ColorScheme, type Theme } from '../theme';

const DesignSystemContext = createContext<Theme | null>(null);

export interface DesignSystemProviderProps {
  children: ReactNode;
  /** Override system color scheme (tests, Storybook). */
  colorScheme?: ColorScheme;
}

export function DesignSystemProvider({ children, colorScheme }: DesignSystemProviderProps) {
  const systemScheme = useRNColorScheme();
  const scheme: ColorScheme = colorScheme ?? (systemScheme === 'dark' ? 'dark' : 'light');
  const theme = useMemo(() => getTheme(scheme), [scheme]);

  return <DesignSystemContext.Provider value={theme}>{children}</DesignSystemContext.Provider>;
}

export function useTheme(): Theme {
  const theme = useContext(DesignSystemContext);
  if (!theme) {
    throw new Error('useTheme must be used within DesignSystemProvider');
  }
  return theme;
}
