import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import type { StateStorage } from 'zustand/middleware';

const noopStorage: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

/** Expo Router web static SSR(Node) — `window` 없음. 네이티브·브라우저는 AsyncStorage. */
export function getPersistStorage(): StateStorage {
  if (Platform.OS === 'web' && typeof window === 'undefined') {
    return noopStorage;
  }
  return AsyncStorage as unknown as StateStorage;
}
