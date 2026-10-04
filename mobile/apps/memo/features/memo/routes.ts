import type { Href } from 'expo-router';

function memoRoutes(prefix: '' | '/memo') {
  const p = prefix;
  return {
    root: (p || '/') as Href,
    archive: `${p}/archive` as Href,
    add: `${p}/add` as Href,
    search: `${p}/search` as Href,
  };
}

/** `@base/memo` standalone 앱 */
export const MEMO_ROUTES = memoRoutes('');

/** `@base/base` Settings 탭 옆 Memo 탭 (`app/memo/…`) */
export const MEMO_TAB_ROUTES = memoRoutes('/memo');
