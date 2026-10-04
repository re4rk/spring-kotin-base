import { openExternalUrl } from '@base/native';

/** 제품 앱 (`@base/product`) 딥링크 */
export const PRODUCT_APP_SCHEME = 'base://';

export async function openProductApp(path = ''): Promise<boolean> {
  const normalized = path.replace(/^\//, '');
  const url = normalized ? `base://${normalized}` : PRODUCT_APP_SCHEME;
  return openExternalUrl(url);
}
