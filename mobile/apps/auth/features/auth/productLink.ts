import { openExternalUrl } from '@base/native';

/** 런처 앱 (`@base/launcher`, scheme `base`) */
export const PRODUCT_APP_SCHEME = 'base://';

export async function openProductApp(path = ''): Promise<boolean> {
  const normalized = path.replace(/^\//, '');
  const url = normalized ? `base://${normalized}` : PRODUCT_APP_SCHEME;
  return openExternalUrl(url);
}
