import { Alert, Pressable } from 'react-native';
import { Badge, HStack, Surface, Text, useTheme } from '@base/mobile-design-system';
import { ContentScreen, ContentSection, ListRow } from '@base/mobile-ui';

const FEED = [
  { title: '오늘의 추천', subtitle: '리퀴드 글래스 · 네이티브 탭', badge: 'NEW' },
  { title: '진행 중 주문', subtitle: '배송 준비 · 오후 3시 도착 예정' },
  { title: '이벤트', subtitle: '첫 구매 10% 쿠폰' },
] as const;

export function HomeExampleScreen() {
  const theme = useTheme();

  return (
    <ContentScreen title="홈" subtitle="섹션 · 카드 · ListRow">
      <ContentSection title="바로가기">
        <HStack gap="x3">
          {(['검색', '알림', '장바구니'] as const).map((label) => (
            <Pressable
              key={label}
              style={{ flex: 1 }}
              onPress={() => Alert.alert(label, '예시 네비게이션')}>
              <Surface radius="lg" padding="x4" bordered style={{ alignItems: 'center' }}>
                <Text variant="label">{label}</Text>
              </Surface>
            </Pressable>
          ))}
        </HStack>
      </ContentSection>
      <ContentSection title="피드">
        {FEED.map((item, index) => (
          <ListRow
            key={item.title}
            title={item.title}
            subtitle={item.subtitle}
            onPress={() => Alert.alert(item.title)}
            showSeparator={index < FEED.length - 1}
            trailing={
              'badge' in item && item.badge ? (
                <Badge label={item.badge} variant="primary" />
              ) : undefined
            }
          />
        ))}
      </ContentSection>
      <Text variant="caption" tone="muted" style={{ marginTop: theme.spacing.x4 }}>
        가로 회전 시 ContentScreen maxWidth 적용
      </Text>
    </ContentScreen>
  );
}
