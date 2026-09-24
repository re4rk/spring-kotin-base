import {
  createAsyncStorage,
  createLogger,
  type KeyValueStorage,
} from '@base/mobile-utils';

import type { AuthSession, AuthStorageConfig } from './types';

const log = createLogger('AuthSession');
const SESSION_KEY = 'session';

let storage: KeyValueStorage = createAsyncStorage({ keyPrefix: '@base/mobile-store/' });

export function configureAuthStorage(config: AuthStorageConfig = {}): void {
  storage = createAsyncStorage({
    keyPrefix: config.keyPrefix ?? '@base/mobile-store/',
  });
}

export async function readAuthSession(): Promise<AuthSession | null> {
  const raw = await storage.getItem(SESSION_KEY);
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw) as AuthSession;
  } catch {
    log.warn('invalid session payload, clearing');
    await storage.removeItem(SESSION_KEY);
    return null;
  }
}

export async function writeAuthSession(email: string): Promise<AuthSession> {
  const session: AuthSession = {
    email,
    loggedInAt: new Date().toISOString(),
  };
  await storage.setItem(SESSION_KEY, JSON.stringify(session));
  log.info('signed in', email);
  return session;
}

export async function clearAuthSession(): Promise<void> {
  await storage.removeItem(SESSION_KEY);
  log.info('signed out');
}
