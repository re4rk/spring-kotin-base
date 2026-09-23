import { Stack, Text } from '@base/mobile-design-system';
import { LiquidGlassScreen, useGlassTone } from '@base/mobile-ui';

import { liquidGlassBackgroundSource } from '../constants/screenBackground';

export function LiquidGlassDemoScreen() {
  const { primary: bodyTone, muted: mutedTone } = useGlassTone();

  return (
    <LiquidGlassScreen
      title="Liquid Glass"
      subtitle="@base/mobile-ui"
      backgroundSource={liquidGlassBackgroundSource}>
      <Stack gap="x4" align="center">
        <Text variant="body" tone={bodyTone} style={{ textAlign: 'center' }}>
          iOS 26+에서 네이티브 글래스 카드가 표시됩니다. 그 외 OS/버전은 glassFallback Surface로
          대체됩니다.
        </Text>
        <Text variant="label" tone={mutedTone} style={{ textAlign: 'center' }}>
          useGlassTone()으로 onGlass / onSurface 톤을 맞춥니다.
        </Text>
      </Stack>
    </LiquidGlassScreen>
  );
}
