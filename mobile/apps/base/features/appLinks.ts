import { FeatureLink, openExternalUrl } from '@base/native';

export { BaseLink, FeatureLink } from '@base/native';

export const APP_SCHEMES = {
  base: 'base://home',
  auth: FeatureLink.authLogin,
  memo: FeatureLink.memoStandalone,
  chat: FeatureLink.chat,
  photos: FeatureLink.photos,
  settings: FeatureLink.settingsStandalone,
  dev: FeatureLink.dev,
} as const;

export function openAuthApp(): Promise<boolean> {
  return openExternalUrl(FeatureLink.authLogin);
}

export function openMemoApp(): Promise<boolean> {
  return openExternalUrl(FeatureLink.memoStandalone);
}

export function openChatApp(): Promise<boolean> {
  return openExternalUrl(FeatureLink.chat);
}

export function openPhotosApp(): Promise<boolean> {
  return openExternalUrl(FeatureLink.photos);
}

export function openDevApp(): Promise<boolean> {
  return openExternalUrl(FeatureLink.dev);
}
