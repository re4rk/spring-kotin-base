import { openExternalUrl } from '@base/native';

/** Auth 앱 (`@base/auth`) — 로그인 · 회원가입 */
export const AUTH_APP_LOGIN_URL = 'base-auth://login' as const;
export const AUTH_APP_SIGNUP_URL = 'base-auth://signup' as const;

export function openAuthAppLogin(): Promise<boolean> {
  return openExternalUrl(AUTH_APP_LOGIN_URL);
}

export function openAuthAppSignUp(): Promise<boolean> {
  return openExternalUrl(AUTH_APP_SIGNUP_URL);
}
