import { useRef, useState } from 'react';
import { Alert, Pressable, View } from 'react-native';
import { IconButton, Text, useTheme } from '@base/mobile-design-system';
import {
  ContentScreen,
  ContentSection,
  ListRow,
  NativeBottomSheetModal,
  NativeBottomSheetProvider,
  NativeMenu,
  type NativeBottomSheetRef,
} from '@base/mobile-ui';

const ITEMS = [
  { id: 'a', title: 'Weekly note', meta: '초안' },
  { id: 'b', title: 'Trip checklist', meta: '공유됨' },
  { id: 'c', title: 'Recipe clip', meta: '비공개' },
];

export function QuickActionsExampleScreen() {
  const theme = useTheme();
  const sheetRef = useRef<NativeBottomSheetRef>(null);
  const [sheetItem, setSheetItem] = useState<(typeof ITEMS)[number] | null>(null);

  return (
    <NativeBottomSheetProvider>
      <ContentScreen variant="settings" title="빠른 작업" subtitle="NativeMenu · BottomSheetModal · ListRow">
        <ContentSection variant="settings" title="문서">
          {ITEMS.map((item, index) => (
            <View
              key={item.id}
              style={{ flexDirection: 'row', alignItems: 'center', paddingRight: theme.spacing.x2 }}>
              <View style={{ flex: 1 }}>
                <ListRow
                  title={item.title}
                  subtitle={item.meta}
                  onPress={() => {
                    setSheetItem(item);
                    sheetRef.current?.present();
                  }}
                  showSeparator={index < ITEMS.length - 1}
                />
              </View>
              <NativeMenu
                title={item.title}
                actions={[
                  { id: 'open', label: '열기' },
                  { id: 'pin', label: '고정' },
                  { id: 'delete', label: '삭제', destructive: true },
                ]}
                onAction={(id) => Alert.alert(item.title, id)}>
                <IconButton accessibilityLabel={`${item.title} 메뉴`}>
                  <Text variant="title" tone="muted">
                    ⋯
                  </Text>
                </IconButton>
              </NativeMenu>
            </View>
          ))}
        </ContentSection>

        <ContentSection variant="form" title="팁" footer="행 탭 → 시트 · ⋯ → NativeMenu">
          <Pressable onPress={() => Alert.alert('팁', '실제 앱에서는 ListRow만 쓰거나 메뉴만 쓰면 됩니다.')}>
            <Text variant="body" tone="secondary">
              두 패턴을 한 화면에 모아 둔 예시입니다.
            </Text>
          </Pressable>
        </ContentSection>
      </ContentScreen>

      <NativeBottomSheetModal
        ref={sheetRef}
        snapPoints={['40%']}
        enablePanDownToClose
        onDismiss={() => setSheetItem(null)}>
        <Text variant="title" tone="primary">
          {sheetItem?.title ?? '문서'}
        </Text>
        <Text variant="caption" tone="muted" style={{ marginTop: theme.spacing.x2 }}>
          {sheetItem?.meta}
        </Text>
        <ListRow
          title="미리보기"
          onPress={() => Alert.alert('미리보기', sheetItem?.title ?? '')}
          showSeparator={false}
        />
      </NativeBottomSheetModal>
    </NativeBottomSheetProvider>
  );
}
