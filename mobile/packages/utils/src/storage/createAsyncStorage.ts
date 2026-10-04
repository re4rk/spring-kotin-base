import AsyncStorage from '@react-native-async-storage/async-storage';

import type { KeyValueStorage } from './types';

type AsyncStorageLike = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
};

export type CreateAsyncStorageOptions = {
  /** 키 충돌 방지 접두사 (예: `@base/base/`) */
  keyPrefix?: string;
  storage?: AsyncStorageLike;
};

/** AsyncStorage 등 백엔드를 `KeyValueStorage`로 감쌉니다. */
export function bindKeyValueStorage(
  backend: AsyncStorageLike,
  keyPrefix = '',
): KeyValueStorage {
  return {
    getItem: (key) => backend.getItem(keyPrefix + key),
    setItem: (key, value) => backend.setItem(keyPrefix + key, value),
    removeItem: (key) => backend.removeItem(keyPrefix + key),
  };
}

/**
 * `@react-native-async-storage/async-storage` 래퍼.
 * 앱에 peer 패키지가 설치되어 있어야 합니다.
 */
export function createAsyncStorage(options: CreateAsyncStorageOptions = {}): KeyValueStorage {
  const prefix = options.keyPrefix ?? '';
  const backend = options.storage ?? AsyncStorage;
  return bindKeyValueStorage(backend, prefix);
}
