import { useState } from 'react';
import { Alert, Pressable, View } from 'react-native';
import { Button, HStack, Text, useTheme } from '@base/mobile-design-system';
import { ContentScreen, ContentSection, ListRow } from '@base/mobile-ui';

const ITEMS = [
  { id: '1', name: '무선 이어폰 Pro', price: 89000, qty: 1 },
  { id: '2', name: 'USB-C 케이블 1m', price: 12000, qty: 2 },
] as const;

export function CartExampleScreen() {
  const theme = useTheme();
  const [quantities, setQuantities] = useState<Record<string, number>>({
    '1': 1,
    '2': 2,
  });

  const total = ITEMS.reduce((sum, item) => sum + item.price * (quantities[item.id] ?? 0), 0);

  return (
    <ContentScreen title="장바구니" subtitle="수량 · 합계">
      <ContentSection variant="settings">
        {ITEMS.map((item, i) => (
          <ListRow
            key={item.id}
            title={item.name}
            subtitle={`${item.price.toLocaleString()}원`}
            trailing={
              <HStack gap="x3" style={{ alignItems: 'center' }}>
                <Pressable
                  hitSlop={8}
                  onPress={() =>
                    setQuantities((q) => ({
                      ...q,
                      [item.id]: Math.max(0, (q[item.id] ?? 0) - 1),
                    }))
                  }>
                  <Text variant="title" tone="primary">
                    −
                  </Text>
                </Pressable>
                <Text variant="label">{quantities[item.id] ?? 0}</Text>
                <Pressable
                  hitSlop={8}
                  onPress={() =>
                    setQuantities((q) => ({ ...q, [item.id]: (q[item.id] ?? 0) + 1 }))
                  }>
                  <Text variant="title" tone="primary">
                    +
                  </Text>
                </Pressable>
              </HStack>
            }
            showChevron={false}
            showSeparator={i < ITEMS.length - 1}
          />
        ))}
      </ContentSection>
      <View
        style={{
          marginTop: theme.spacing.x6,
          padding: theme.spacing.x5,
          backgroundColor: theme.colors.background.primary,
          borderRadius: theme.radius.lg,
        }}>
        <HStack style={{ justifyContent: 'space-between' }}>
          <Text variant="title">결제 예정</Text>
          <Text variant="title" tone="primary">
            {total.toLocaleString()}원
          </Text>
        </HStack>
      </View>
      <View style={{ marginTop: theme.spacing.x4 }}>
        <Button label="주문하기" onPress={() => Alert.alert('주문', `${total.toLocaleString()}원`)} />
      </View>
    </ContentScreen>
  );
}
