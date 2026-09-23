import { Text } from '@base/mobile-design-system';

/** Web 등 Host 미지원 플랫폼 */
export function NativeBrandHostDemo() {
  return (
    <Text variant="caption" tone="muted">
      BrandedNativeHost는 iOS/Android에서만 SwiftUI/Compose Host를 사용합니다.
    </Text>
  );
}
