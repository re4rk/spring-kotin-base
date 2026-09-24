export type StoredPhoto = {
  id: string;
  uri: string;
  width: number;
  height: number;
  createdAt: string;
};

export type CapturePhotoResult = {
  uri: string;
  width: number;
  height: number;
};
