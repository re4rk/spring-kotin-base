import * as ImagePicker from 'expo-image-picker';
import { Platform } from 'react-native';

import type { CapturePhotoResult } from './types';

export type CapturePhotoOptions = {
  quality?: number;
  allowsEditing?: boolean;
};

/** 카메라 촬영 (취소 시 `null`) */
export async function capturePhotoFromCamera(
  options: CapturePhotoOptions = {},
): Promise<CapturePhotoResult | null> {
  if (Platform.OS === 'web') {
    return null;
  }

  const { quality = 0.85, allowsEditing = false } = options;

  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) {
    throw new Error('카메라 권한이 필요합니다. 설정에서 허용해 주세요.');
  }

  const result = await ImagePicker.launchCameraAsync({
    mediaTypes: ['images'],
    quality,
    allowsEditing,
    exif: false,
  });

  if (result.canceled || !result.assets[0]) {
    return null;
  }

  const asset = result.assets[0];
  return {
    uri: asset.uri,
    width: asset.width,
    height: asset.height,
  };
}
