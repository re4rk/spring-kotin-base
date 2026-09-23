import { useTheme } from '@base/mobile-design-system';
import { useNavigation } from 'expo-router';
import { useLayoutEffect, useMemo } from 'react';

import {
  createNativeHeaderOptions,
  type NativeHeaderOptionsConfig,
} from './nativeHeaderOptions';

/**
 * 화면에서 Expo Router 스택 **네이티브 헤더** 옵션 적용.
 * `@base/mobile-design-system` TopNavigation(RN View) 대신 사용.
 */
export function useNativeHeaderScreen(config: NativeHeaderOptionsConfig) {
  const theme = useTheme();
  const navigation = useNavigation();

  const options = useMemo(
    () => createNativeHeaderOptions(theme, config),
    [
      theme,
      config.title,
      config.headerShown,
      config.headerBackTitle,
      config.headerRight,
      config.headerLeft,
    ],
  );

  useLayoutEffect(() => {
    navigation.setOptions(options);
  }, [navigation, options]);
}
