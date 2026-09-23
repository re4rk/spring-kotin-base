import { isGlassEffectAPIAvailable, isLiquidGlassAvailable } from 'expo-glass-effect';

export function isLiquidGlassReady() {
  return isGlassEffectAPIAvailable() && isLiquidGlassAvailable();
}
