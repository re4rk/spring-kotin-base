import { Host, type HostProps } from '@expo/ui/jetpack-compose';

import { useNativeBrand } from '../../brand/useNativeBrand';
import type { BrandedNativeHostProps } from './BrandedNativeHost.types';

/** DS primary → Compose `Host` seedColor (Material 3 seeded palette) */
export function BrandedNativeHost({
  seedColor,
  colorScheme,
  ...props
}: BrandedNativeHostProps) {
  const brand = useNativeBrand();

  return (
    <Host
      {...(props as HostProps)}
      seedColor={seedColor ?? brand.seedColor}
      colorScheme={colorScheme ?? brand.themeVariant}
    />
  );
}
