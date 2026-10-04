import { openExternalUrl } from '@base/native';

export function openAuthAppLogin(): Promise<boolean> {
  return openExternalUrl('base-auth://login');
}

export function openDevApp(): Promise<boolean> {
  return openExternalUrl('base-dev://');
}
