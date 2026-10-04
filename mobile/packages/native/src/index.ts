export { haptics, triggerHaptic, type HapticKind } from './haptics';

export { createAppUrl, openExternalUrl, parseIncomingUrl } from './linking';
export {
  BaseLink,
  FeatureLink,
  baseDeepLinkToPath,
  incomingBasePath,
  navigateBaseDeepLink,
} from './deepLinks';
export type { BaseLinkUrl, FeatureLinkUrl } from './deepLinks';

export { getAppVersion, getDeviceSummary, type DeviceSummary } from './device';

export {
  getNativePermissionStatus,
  requestNativePermission,
  type NativePermissionKind,
  type PermissionStatus,
} from './permissions';

export {
  captureAndStorePhoto,
  capturePhotoFromCamera,
  deleteStoredPhoto,
  listStoredPhotos,
  pickAndStorePhotosFromLibrary,
  pickPhotosFromLibrary,
  type CapturePhotoOptions,
  type CapturePhotoResult,
  type PickPhotoOptions,
  type StoredPhoto,
} from './media';
