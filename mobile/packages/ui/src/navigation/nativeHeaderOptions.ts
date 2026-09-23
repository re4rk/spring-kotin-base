import type { Theme } from '@base/mobile-design-system';
import type { NativeStackNavigationOptions } from '@react-navigation/native-stack';

export type NativeHeaderOptionsConfig = {
  title?: string;
  headerShown?: boolean;
  headerBackTitle?: string;
  headerRight?: NativeStackNavigationOptions['headerRight'];
  headerLeft?: NativeStackNavigationOptions['headerLeft'];
};

/** React Navigation / Expo Router **네이티브** 스택 헤더 (UINavigationBar · Material toolbar) */
export function createNativeHeaderOptions(
  theme: Theme,
  config: NativeHeaderOptionsConfig,
): NativeStackNavigationOptions {
  return {
    title: config.title,
    headerShown: config.headerShown ?? true,
    headerBackTitle: config.headerBackTitle,
    headerRight: config.headerRight,
    headerLeft: config.headerLeft,
    headerStyle: {
      backgroundColor: theme.colors.background.secondary,
    },
    headerTintColor: theme.colors.interactive.primary,
    headerTitleStyle: {
      color: theme.colors.text.primary,
      fontWeight: '600',
      fontSize: 18,
    },
    headerShadowVisible: false,
    headerBackTitleVisible: false,
  };
}
