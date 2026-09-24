import { Alert } from 'react-native';
import { AvatarPlaceholder, HStack, Text, useTheme, VStack } from '@base/mobile-design-system';
import { ContentScreen, ContentSection, ListRow } from '@base/mobile-ui';

export function MyPageExampleScreen() {
  const theme = useTheme();

  return (
    <ContentScreen variant="settings" title="마이페이지">
      <VStack gap="x4" align="center" style={{ marginBottom: theme.spacing.x6 }}>
        <AvatarPlaceholder size={72} initials="KM" />
        <VStack gap="x1" align="center">
          <Text variant="title">김민수</Text>
          <Text variant="caption" tone="muted">
            @minsu.k · Pro
          </Text>
        </VStack>
        <HStack gap="x6">
          <VStack align="center" gap="x1">
            <Text variant="title">12</Text>
            <Text variant="caption" tone="muted">
              주문
            </Text>
          </VStack>
          <VStack align="center" gap="x1">
            <Text variant="title">4</Text>
            <Text variant="caption" tone="muted">
              리뷰
            </Text>
          </VStack>
          <VStack align="center" gap="x1">
            <Text variant="title">2</Text>
            <Text variant="caption" tone="muted">
              쿠폰
            </Text>
          </VStack>
        </HStack>
      </VStack>
      <ContentSection variant="settings" title="메뉴">
        <ListRow title="주문 내역" onPress={() => Alert.alert('주문 내역')} />
        <ListRow title="찜한 상품" onPress={() => Alert.alert('찜')} />
        <ListRow title="배송지 관리" onPress={() => Alert.alert('배송지')} />
        <ListRow title="고객센터" onPress={() => Alert.alert('고객센터')} showSeparator={false} />
      </ContentSection>
    </ContentScreen>
  );
}
