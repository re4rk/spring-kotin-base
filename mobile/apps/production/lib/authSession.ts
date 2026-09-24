import { createAsyncStorage, createLogger } from '@base/mobile-utils';

const log = createLogger('AuthSession');
const storage = createAsyncStorage({ keyPrefix: '@base/mobile-app/' });

const SESSION_KEY = 'session';

export type AuthSession = {
  email: string;
  loggedInAt: string;
};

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
