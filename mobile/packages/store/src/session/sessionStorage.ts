import type { TokenResponse, UserResponse } from '@base/api-core';
import {
  createAsyncStorage,
  createLogger,
  type KeyValueStorage,
} from '@base/utils';

import type { AuthSession, AuthStorageConfig } from './types';

const log = createLogger('AuthSession');
const SESSION_KEY = 'session';

let storage: KeyValueStorage = createAsyncStorage({ keyPrefix: '@base/store/' });

export function configureAuthStorage(config: AuthStorageConfig = {}): void {
  storage = createAsyncStorage({
    keyPrefix: config.keyPrefix ?? '@base/store/',
  });
}

function isAuthSession(value: unknown): value is AuthSession {
  if (typeof value !== 'object' || value == null) {
    return false;
  }
  const s = value as AuthSession;
  return (
    typeof s.email === 'string' &&
    typeof s.accessToken === 'string' &&
    typeof s.userId === 'number'
  );
}

export async function readAuthSession(): Promise<AuthSession | null> {
  const raw = await storage.getItem(SESSION_KEY);
  if (!raw) {
    return null;
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isAuthSession(parsed)) {
      log.warn('legacy or invalid session payload, clearing');
      await storage.removeItem(SESSION_KEY);
      return null;
    }
    return parsed;
  } catch {
    log.warn('invalid session payload, clearing');
    await storage.removeItem(SESSION_KEY);
    return null;
  }
}

export async function writeAuthSession(
  user: UserResponse,
  tokens: TokenResponse,
): Promise<AuthSession> {
  const session: AuthSession = {
    userId: user.id,
    email: user.email,
    name: user.name,
    roles: user.roles,
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
    loggedInAt: new Date().toISOString(),
  };
  await storage.setItem(SESSION_KEY, JSON.stringify(session));
  log.info('signed in', user.email);
  return session;
}

export async function clearAuthSession(): Promise<void> {
  await storage.removeItem(SESSION_KEY);
  log.info('signed out');
}
