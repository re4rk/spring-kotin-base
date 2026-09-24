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
  signIn: (email: string) => Promise<AuthSession>;
  signOut: () => Promise<void>;
  refreshSession: () => Promise<void>;
};

export const useAuthStore = create<AuthStoreState>((set) => ({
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

  signIn: async (email) => {
    const session = await writeAuthSession(email);
    set({ session });
    return session;
  },

  signOut: async () => {
    await clearAuthSession();
    set({ session: null });
  },

  refreshSession: async () => {
    set({ session: await readAuthSession() });
  },
}));
