import { liquidGlassBackgroundSource } from '@/constants/screenBackground';
import { Stack, Text } from '@base/mobile-design-system';
import { LiquidGlassScreen, useGlassTone } from '@base/mobile-ui';

export default function AboutScreen() {
  const { glassReady, primary: tone, muted } = useGlassTone();

  return (
    <LiquidGlassScreen
      title="About"
      subtitle="base mobile"
      backgroundSource={liquidGlassBackgroundSource}>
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
