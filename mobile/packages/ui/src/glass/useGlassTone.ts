import type { TextTone } from '@base/mobile-design-system';

import { isLiquidGlassReady } from './isLiquidGlassReady';

export type GlassTonePair = {
  primary: TextTone;
  muted: TextTone;
};

export function useGlassTone(): GlassTonePair & { glassReady: boolean } {
  const glassReady = isLiquidGlassReady();

  return {
    glassReady,
    primary: glassReady ? 'onGlass' : 'onSurface',
    muted: glassReady ? 'onGlassMuted' : 'onSurfaceMuted',
  };
}
