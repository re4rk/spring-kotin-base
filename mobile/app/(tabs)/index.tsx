import { liquidGlassBackgroundSource } from '@/constants/screenBackground';
import { Stack, Text } from '@base/mobile-design-system';
import { LiquidGlassScreen, useGlassTone } from '@base/mobile-ui';

export default function HomeScreen() {
  const { primary: bodyTone, muted: mutedTone } = useGlassTone();

  return (
    <LiquidGlassScreen
      title="base"
      subtitle="Expo · Liquid Glass"
      backgroundSource={liquidGlassBackgroundSource}>
      <Stack gap="x4" align="center">
        <Text variant="body" tone={bodyTone} style={{ textAlign: 'center' }}>
          모노레포 `mobile/` 패키지입니다. `frontend/`·`backend/`와 같은 레벨에 있으며, iOS
          Liquid Glass와 `@base/mobile-design-system`을 사용합니다.
        </Text>
        <Text variant="label" tone={mutedTone} style={{ textAlign: 'center' }}>
          API 연동 예정 — `@base/api` 공유는 다음 단계입니다.
        </Text>
      </Stack>
    </LiquidGlassScreen>
  );
}
