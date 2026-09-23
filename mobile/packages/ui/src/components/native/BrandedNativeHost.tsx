import { Host, type HostProps } from '@expo/ui/swift-ui';

import { useNativeBrand } from '../../brand/useNativeBrand';
import type { BrandedNativeHostProps } from './BrandedNativeHost.types';

/** @platform ios (fallback when no `.ios.tsx` resolver) */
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
