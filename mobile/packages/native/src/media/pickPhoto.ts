import * as ImagePicker from 'expo-image-picker';
import { Platform } from 'react-native';

import type { CapturePhotoResult } from './types';

export type PickPhotoOptions = {
  quality?: number;
  allowsEditing?: boolean;
  allowsMultipleSelection?: boolean;
  /** 0 = 제한 없음 (다중 선택 시) */
  selectionLimit?: number;
};

function assetToResult(asset: ImagePicker.ImagePickerAsset): CapturePhotoResult {
  return {
    uri: asset.uri,
    width: asset.width,
    height: asset.height,
  };
}

/** 사진 앨범에서 선택 (취소 시 빈 배열) */
export async function pickPhotosFromLibrary(
  options: PickPhotoOptions = {},
): Promise<CapturePhotoResult[]> {
  if (Platform.OS === 'web') {
    return [];
  }

  const {
    quality = 0.85,
    allowsEditing = false,
    allowsMultipleSelection = true,
    selectionLimit = 0,
  } = options;

  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) {
    throw new Error('사진 보관함 권한이 필요합니다. 설정에서 허용해 주세요.');
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    quality,
    allowsEditing: allowsMultipleSelection ? false : allowsEditing,
    allowsMultipleSelection,
    selectionLimit,
    exif: false,
  });

  if (result.canceled || result.assets.length === 0) {
    return [];
  }

  return result.assets.map(assetToResult);
}
