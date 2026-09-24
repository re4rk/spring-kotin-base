import { authApi } from '@base/api-core';
import type { LoginRequest, RegisterRequest } from '@base/api-core';
import { create } from 'zustand';

import {
  clearAuthSession,
  readAuthSession,
  writeAuthSession,
} from '../session/sessionStorage';
import type { AuthSession } from '../session/types';

export type AuthStoreState = {
  session: AuthSession | null;
  isLoading: boolean;
  hydrate: () => Promise<void>;
  signIn: (credentials: LoginRequest) => Promise<AuthSession>;
  signUp: (input: RegisterRequest) => Promise<AuthSession>;
  signOut: () => Promise<void>;
  refreshSession: () => Promise<void>;
};

export const useAuthStore = create<AuthStoreState>((set, get) => ({
  session: null,
  isLoading: true,

  hydrate: async () => {
    set({ isLoading: true });
    try {
      const session = await readAuthSession();
      set({ session, isLoading: false });
    } catch {
      set({ session: null, isLoading: false });
    }
  },

  signIn: async (credentials) => {
    const tokens = await authApi.login(credentials);
    const user = await authApi.me(tokens.accessToken);
    const session = await writeAuthSession(user, tokens);
    set({ session });
    return session;
  },

  signUp: async (input) => {
    await authApi.register(input);
    return get().signIn({ email: input.email, password: input.password });
  },

  signOut: async () => {
    await clearAuthSession();
    set({ session: null });
  },

  refreshSession: async () => {
    set({ session: await readAuthSession() });
  },
}));
