import { openExternalUrl } from '@base/native';

export const APP_SCHEMES = {
  launcher: 'base://',
  auth: 'base-auth://login',
  memo: 'base-memo://',
  chat: 'base-chat://',
  photos: 'base-photos://',
  settings: 'base-settings://',
  dev: 'base-dev://',
} as const;

export function openAuthApp(): Promise<boolean> {
  return openExternalUrl(APP_SCHEMES.auth);
}

export function openMemoApp(): Promise<boolean> {
  return openExternalUrl(APP_SCHEMES.memo);
}

export function openChatApp(): Promise<boolean> {
  return openExternalUrl(APP_SCHEMES.chat);
}

export function openPhotosApp(): Promise<boolean> {
  return openExternalUrl(APP_SCHEMES.photos);
}

export function openSettingsApp(): Promise<boolean> {
  return openExternalUrl(APP_SCHEMES.settings);
}

export function openDevApp(): Promise<boolean> {
  return openExternalUrl(APP_SCHEMES.dev);
}
