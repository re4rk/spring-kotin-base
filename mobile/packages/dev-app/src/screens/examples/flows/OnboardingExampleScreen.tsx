import { useState } from 'react';
import { View } from 'react-native';
import { Button, Surface, Text, useTheme, VStack } from '@base/mobile-design-system';

const STEPS = [
  { title: '한곳에서 관리', body: '주문·알림·설정을 DS 패턴으로 통일해 보세요.' },
  { title: '네이티브와 DS', body: '폼은 NativeField, 리스트는 ListRow로 구성합니다.' },
  { title: '바로 시작', body: 'Dev 예시 탭에서 다른 화면 흐름도 확인할 수 있어요.' },
] as const;

export function OnboardingExampleScreen() {
  const theme = useTheme();
  const [step, setStep] = useState(0);
  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.colors.background.secondary,
        padding: theme.spacing.x6,
        justifyContent: 'space-between',
      }}>
      <VStack gap="x4">
        <Text variant="caption" tone="muted">
          {step + 1} / {STEPS.length}
        </Text>
        <Surface radius="xl" padding="x6" bordered>
          <VStack gap="x4">
            <Text variant="headline">{current.title}</Text>
            <Text variant="body" tone="secondary">
              {current.body}
            </Text>
          </VStack>
        </Surface>
      </VStack>
      <VStack gap="x3">
        <Button
          label={isLast ? '시작하기' : '다음'}
          onPress={() => setStep((s) => (isLast ? 0 : s + 1))}
        />
        {!isLast ? (
          <Button label="건너뛰기" variant="ghost" onPress={() => setStep(STEPS.length - 1)} />
        ) : null}
      </VStack>
    </View>
  );
}
