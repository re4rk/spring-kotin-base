import { View } from 'react-native';

import type { BrandedNativeHostProps } from './BrandedNativeHost.types';

/** Web: SwiftUI/Compose Host 없음 — 자식만 RN View로 감쌈 */
export function BrandedNativeHost({ children, style }: BrandedNativeHostProps) {
  return <View style={style}>{children}</View>;
}
