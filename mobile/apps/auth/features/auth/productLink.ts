import { openExternalUrl } from '@base/native';

/** 대표 앱 (`@base/base`, scheme `base`) */
export const PRODUCT_APP_SCHEME = 'base://';

export async function openProductApp(path = ''): Promise<boolean> {
  const normalized = path.replace(/^\//, '');
  const url = normalized ? `base://${normalized}` : PRODUCT_APP_SCHEME;
  return openExternalUrl(url);
}
