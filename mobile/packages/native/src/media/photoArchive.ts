import { createAsyncStorage, createLogger } from '@base/utils';
import * as FileSystem from 'expo-file-system/legacy';

import { capturePhotoFromCamera } from './capturePhoto';
import { pickPhotosFromLibrary, type PickPhotoOptions } from './pickPhoto';
import type { StoredPhoto } from './types';

const log = createLogger('PhotoArchive');
const INDEX_KEY = 'index';
const storage = createAsyncStorage({ keyPrefix: '@base/base/photos/' });

function photosDirectory(): string {
  const base = FileSystem.documentDirectory;
  if (!base) {
    throw new Error('documentDirectory를 사용할 수 없습니다.');
  }
  return `${base}photos/`;
}

async function ensurePhotosDirectory(): Promise<string> {
  const dir = photosDirectory();
  const info = await FileSystem.getInfoAsync(dir);
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(dir, { intermediates: true });
  }
  return dir;
}

async function readIndex(): Promise<StoredPhoto[]> {
  const raw = await storage.getItem(INDEX_KEY);
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw) as StoredPhoto[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    log.warn('invalid photo index, resetting');
    await storage.removeItem(INDEX_KEY);
    return [];
  }
}

async function writeIndex(photos: StoredPhoto[]): Promise<void> {
  await storage.setItem(INDEX_KEY, JSON.stringify(photos));
}

function newPhotoId(): string {
  return `photo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

async function persistPhotoFile(
  sourceUri: string,
  meta: { width: number; height: number },
): Promise<StoredPhoto> {
  const dir = await ensurePhotosDirectory();
  const id = newPhotoId();
  const destUri = `${dir}${id}.jpg`;

  await FileSystem.copyAsync({ from: sourceUri, to: destUri });

  const photo: StoredPhoto = {
    id,
    uri: destUri,
    width: meta.width,
    height: meta.height,
    createdAt: new Date().toISOString(),
  };

  const index = await readIndex();
  index.unshift(photo);
  await writeIndex(index);
  log.info('stored photo', id);
  return photo;
}

/** 저장된 사진 목록 (최신 먼저) */
export async function listStoredPhotos(): Promise<StoredPhoto[]> {
  const index = await readIndex();
  const existing: StoredPhoto[] = [];
  for (const photo of index) {
    const info = await FileSystem.getInfoAsync(photo.uri);
    if (info.exists) {
      existing.push(photo);
    }
  }
  if (existing.length !== index.length) {
    await writeIndex(existing);
  }
  return existing;
}

/** 촬영 후 앱 documents에 복사·인덱스 저장 */
export async function captureAndStorePhoto(): Promise<StoredPhoto | null> {
  const captured = await capturePhotoFromCamera();
  if (!captured) {
    return null;
  }
  return persistPhotoFile(captured.uri, {
    width: captured.width,
    height: captured.height,
  });
}

/** 앨범에서 선택 후 보관 (다중 가능) */
export async function pickAndStorePhotosFromLibrary(
  options?: PickPhotoOptions,
): Promise<StoredPhoto[]> {
  const picked = await pickPhotosFromLibrary(options);
  const stored: StoredPhoto[] = [];
  for (const item of picked) {
    stored.push(
      await persistPhotoFile(item.uri, {
        width: item.width,
        height: item.height,
      }),
    );
  }
  return stored;
}

export async function deleteStoredPhoto(id: string): Promise<void> {
  const index = await readIndex();
  const target = index.find((p) => p.id === id);
  if (target) {
    try {
      await FileSystem.deleteAsync(target.uri, { idempotent: true });
    } catch (e) {
      log.warn('delete file failed', e);
    }
  }
  await writeIndex(index.filter((p) => p.id !== id));
}
