import { useEffect, type ReactNode } from 'react';

import { configureAuthStorage } from '../session/sessionStorage';
import type { AuthStorageConfig } from '../session/types';
import { useAuthStore } from '../store/authStore';
import { useSettingsStore } from '../store/settingsStore';

import type { LoginRequest, RegisterRequest } from '@base/api-core';

import type { AuthSession } from '../session/types';

export type AuthContextValue = {
  session: AuthSession | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signIn: (credentials: LoginRequest) => Promise<AuthSession>;
  signUp: (input: RegisterRequest) => Promise<AuthSession>;
  signOut: () => Promise<void>;
  refreshSession: () => Promise<void>;
};

export type AppStoreProviderProps = {
  children: ReactNode;
  /** Auth AsyncStorage key prefix */
  authStorage?: AuthStorageConfig;
};

/** Auth 세션 hydrate + global config (Zustand persist) rehydrate */
export function AppStoreProvider({ children, authStorage }: AppStoreProviderProps) {
  if (authStorage) {
    configureAuthStorage(authStorage);
  }

  const hydrateAuth = useAuthStore((s) => s.hydrate);

  useEffect(() => {
    void hydrateAuth();
    void Promise.resolve(useSettingsStore.persist.rehydrate()).finally(() => {
      if (!useSettingsStore.getState().hasHydrated) {
        useSettingsStore.setState({ hasHydrated: true });
      }
    });
  }, [hydrateAuth]);

  return children;
}

export function useAuth(): AuthContextValue {
  const session = useAuthStore((s) => s.session);
  const isLoading = useAuthStore((s) => s.isLoading);
  const signIn = useAuthStore((s) => s.signIn);
  const signUp = useAuthStore((s) => s.signUp);
  const signOut = useAuthStore((s) => s.signOut);
  const refreshSession = useAuthStore((s) => s.refreshSession);

  return {
    session,
    isAuthenticated: session != null,
    isLoading,
    signIn,
    signUp,
    signOut,
    refreshSession,
  };
}
