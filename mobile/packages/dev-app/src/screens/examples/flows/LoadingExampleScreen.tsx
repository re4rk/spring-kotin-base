import { ActivityIndicator, View } from 'react-native';
import { Button, Surface, Text, useTheme, VStack } from '@base/mobile-design-system';
import { ContentScreen, ContentSection } from '@base/mobile-ui';

export function LoadingExampleScreen() {
  const theme = useTheme();

  return (
    <ContentScreen title="로딩" subtitle="전체 · 인라인">
      <ContentSection title="전체 화면형">
        <View
          style={{
            minHeight: 160,
            alignItems: 'center',
            justifyContent: 'center',
            gap: theme.spacing.x3,
          }}>
          <ActivityIndicator size="large" color={theme.colors.interactive.primary} />
          <Text variant="body" tone="secondary">
            데이터를 불러오는 중…
          </Text>
        </View>
      </ContentSection>
      <ContentSection title="카드 인라인">
        <Surface radius="lg" padding="x5" bordered>
          <VStack gap="x3" align="center">
            <ActivityIndicator color={theme.colors.interactive.primary} />
            <Text variant="caption" tone="muted">
              결제 승인 대기
            </Text>
          </VStack>
        </Surface>
      </ContentSection>
      <Button label="새로고침 (데모)" variant="secondary" onPress={() => undefined} />
    </ContentScreen>
  );
}
