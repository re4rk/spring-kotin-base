import { BaseLink, openExternalUrl } from '@base/native';

/** Memo Close → `@base/base` (`base://home`) */
export function openProductApp(): Promise<boolean> {
  return openExternalUrl(BaseLink.home);
}
