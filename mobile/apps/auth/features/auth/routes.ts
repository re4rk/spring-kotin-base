import type { Href } from 'expo-router';

/** Auth 도메인 Expo Router 경로 */
export const AUTH_ROUTES = {
  root: '/auth',
  login: '/auth/login',
  signup: '/auth/signup',
} as const satisfies Record<string, Href>;
