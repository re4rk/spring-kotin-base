import { LiquidGlassScreen, isLiquidGlassReady } from '@/components/LiquidGlassScreen';
import { Stack, Text } from '@base/mobile-design-system';

export default function AboutScreen() {
  const glassReady = isLiquidGlassReady();
  const tone = glassReady ? 'onGlass' : 'onSurface';
  const muted = glassReady ? 'onGlassMuted' : 'onSurfaceMuted';

  return (
    <LiquidGlassScreen title="About" subtitle="base mobile">
      <Stack gap="x3" align="center">
        <Text variant="body" tone={tone} style={{ textAlign: 'center' }}>
          스택: Expo · TypeScript · Expo Router · NativeTabs · Design System
        </Text>
        <Text variant="body" tone={tone} style={{ textAlign: 'center' }}>
          실행: `cd mobile && npm start`
        </Text>
        <Text variant="caption" tone={muted} style={{ textAlign: 'center' }}>
          {glassReady ? 'Liquid Glass API: available' : 'Liquid Glass API: unavailable (fallback)'}
        </Text>
      </Stack>
    </LiquidGlassScreen>
  );
}
