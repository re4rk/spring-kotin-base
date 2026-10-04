import type { Href } from 'expo-router';

/** `@base/memo` 앱 내부 라우트 */
export const MEMO_ROUTES = {
  root: '/',
  archive: '/archive',
  add: '/add',
  search: '/search',
} as const satisfies Record<string, Href>;
