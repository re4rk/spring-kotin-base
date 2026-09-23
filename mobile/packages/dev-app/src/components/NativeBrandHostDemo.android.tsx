import { Button, Text } from '@expo/ui/jetpack-compose';
import { BrandedNativeHost } from '@base/mobile-ui';

export function NativeBrandHostDemo() {
  return (
    <BrandedNativeHost matchContents>
      <Button onClick={() => undefined}>
        <Text>Compose · DS seedColor</Text>
      </Button>
    </BrandedNativeHost>
  );
}
