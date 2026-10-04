import type { Href } from 'expo-router';

import { parseIncomingUrl } from './linking';

/**
 * Screen name / deep link SSOT (`toss://module/screen` 와 동일 패턴).
 * - `@base/base` 호스트: `base://…`
 * - feature standalone: `base-<feature>://…` (별도 Expo 앱)
 */
export const BaseLink = {
  home: 'base://home',
  list: 'base://list',
  settings: 'base://settings',
  authLogin: 'base://auth/login',
  chat: 'base://chat',
  photos: 'base://photos',
  memo: 'base://memo',
} as const;

export type BaseLinkUrl = (typeof BaseLink)[keyof typeof BaseLink];

export const FeatureLink = {
  authLogin: 'base-auth://login',
  memoStandalone: 'base-memo://',
  memoArchive: 'base-memo://archive',
  memoAdd: 'base-memo://add',
  memoSearch: 'base-memo://search',
  chat: 'base-chat://',
  photos: 'base-photos://',
  settingsStandalone: 'base-settings://',
  dev: 'base-dev://',
} as const;

export type FeatureLinkUrl = (typeof FeatureLink)[keyof typeof FeatureLink];

/** `base://memo`와 `base://memo/…`는 셸의 `/memo` 한 화면이다. */
export function baseDeepLinkToPath(url: string): Href | null {
  if (!url.startsWith('base://')) {
    return null;
  }
  const rest = url.slice('base://'.length).split('?')[0]?.split('#')[0] ?? '';
  if (!rest || rest === 'home') {
    return '/(tabs)';
  }
  if (rest === 'settings') {
    return '/(tabs)/settings';
  }
  if (rest === 'list') {
    return '/(tabs)/list';
  }
  if (rest === 'memo' || rest.startsWith('memo/')) {
    return '/memo';
  }
  return `/${rest}` as Href;
}

/** 수신 URL이 현재 앱(`base`) 라우트면 path 반환 */
export function incomingBasePath(url: string): Href | null {
  const parsed = parseIncomingUrl(url);
  if (parsed.scheme !== 'base') {
    return null;
  }
  const hostPath = [parsed.hostname, parsed.path?.replace(/^\//, '')]
    .filter(Boolean)
    .join('/');
  const canonical = hostPath ? `base://${hostPath}` : 'base://home';
  return baseDeepLinkToPath(canonical);
}

export function navigateBaseDeepLink(
  router: { push: (href: Href) => void; replace: (href: Href) => void },
  url: BaseLinkUrl | string,
  options?: { replace?: boolean },
): boolean {
  const href = baseDeepLinkToPath(url);
  if (!href) {
    return false;
  }
  if (options?.replace) {
    router.replace(href);
  } else {
    router.push(href);
  }
  return true;
}
