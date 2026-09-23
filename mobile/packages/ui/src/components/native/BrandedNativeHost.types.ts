import type { ReactNode } from 'react';
import type { ColorSchemeName, ColorValue, StyleProp, ViewStyle } from 'react-native';

export type BrandedNativeHostProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  matchContents?: boolean | { vertical?: boolean; horizontal?: boolean };
  seedColor?: ColorValue;
  colorScheme?: ColorSchemeName;
  useViewportSizeMeasurement?: boolean;
};
