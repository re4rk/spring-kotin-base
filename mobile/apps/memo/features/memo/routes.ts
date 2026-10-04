import type { Href } from 'expo-router';

/** `@base/memo` standalone — deep link SSOT는 `FeatureLink.memo*` (`@base/native`) */
export const MEMO_ROUTES = {
  root: '/' as Href,
  archive: '/archive' as Href,
  add: '/add' as Href,
  search: '/search' as Href,
} as const;
