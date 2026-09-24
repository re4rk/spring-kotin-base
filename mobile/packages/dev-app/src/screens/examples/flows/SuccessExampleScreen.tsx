import { View } from 'react-native';
import { Button, EmptyState, Text, useTheme, VStack } from '@base/mobile-design-system';

export function SuccessExampleScreen() {
  const theme = useTheme();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.colors.background.secondary,
        padding: theme.spacing.x6,
        justifyContent: 'center',
      }}>
      <EmptyState
        title="주문이 완료됐어요"
        message="오후 3시까지 도착 예정입니다. 알림에서 배송 상태를 확인하세요."
        media={
          <Text variant="display" tone="primary" style={{ fontSize: 48 }}>
            ✓
          </Text>
        }
      />
      <VStack gap="x3" style={{ marginTop: theme.spacing.x8 }}>
        <Button label="주문 내역 보기" onPress={() => undefined} />
        <Button label="홈으로" variant="secondary" onPress={() => undefined} />
      </VStack>
    </View>
  );
}
