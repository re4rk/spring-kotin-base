export { capturePhotoFromCamera, type CapturePhotoOptions } from './capturePhoto';
export { pickPhotosFromLibrary, type PickPhotoOptions } from './pickPhoto';
export {
  captureAndStorePhoto,
  deleteStoredPhoto,
  listStoredPhotos,
  pickAndStorePhotosFromLibrary,
} from './photoArchive';
export type { CapturePhotoResult, StoredPhoto } from './types';
