import { Button } from '@expo/ui/swift-ui';
import { buttonStyle, controlSize } from '@expo/ui/swift-ui/modifiers';
import { BrandedNativeHost } from '@base/mobile-ui';

export function NativeBrandHostDemo() {
  return (
    <BrandedNativeHost matchContents>
      <Button
        label="SwiftUI · DS seedColor"
        onPress={() => undefined}
        modifiers={[buttonStyle('borderedProminent'), controlSize('large')]}
      />
    </BrandedNativeHost>
  );
}
