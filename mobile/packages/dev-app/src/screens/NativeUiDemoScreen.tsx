import { useRef, useState } from 'react';
import { Alert, Platform, Pressable, Text as RNText, View } from 'react-native';
import { Button, Text, useTheme } from '@base/design-system';
import { haptics } from '@base/native';
import {
  NativeBottomSheetModal,
  NativeBottomSheetProvider,
  NativeDateTimePicker,
  NativeMaskedView,
  NativePagerView,
  NativePicker,
  NativeSegmentedControl,
  NativeSlider,
  SettingsRow,
  SettingsScreen,
  SettingsSection,
  useNativeBrand,
  type NativeBottomSheetRef,
  type NativePagerViewRef,
} from '@base/ui';

import { NativeBrandHostDemo } from '../components/NativeBrandHostDemo';

const PICKER_ITEMS = [
  { label: '사과', value: 'apple' },
  { label: '바나나', value: 'banana' },
  { label: '체리', value: 'cherry' },
] as const;

const SEGMENTS = ['전체', '초안', '게시'];

const PAGER_PAGE_COUNT = 3;

export function NativeUiDemoScreen() {
  const theme = useTheme();
  const brand = useNativeBrand();
  const sheetRef = useRef<NativeBottomSheetRef>(null);
  const pagerRef = useRef<NativePagerViewRef>(null);

  const [sliderValue, setSliderValue] = useState(0.35);
  const [segmentIndex, setSegmentIndex] = useState(0);
  const [pickerValue, setPickerValue] = useState<(typeof PICKER_ITEMS)[number]['value']>('apple');
  const [pickedDate, setPickedDate] = useState(() => new Date());
  const [showAndroidDialogPicker, setShowAndroidDialogPicker] = useState(false);
  const [pagerIndex, setPagerIndex] = useState(0);

  const pagerColors = [
    theme.colors.interactive.primary,
    theme.colors.interactive.secondary,
    theme.colors.border.default,
  ];

  return (
    <NativeBottomSheetProvider>
      <SettingsScreen
        title="네이티브 UI"
        subtitle="@expo/ui community · DS accent 자동 적용">
        <SettingsSection
          title="@base/native"
          footer="영역 4 bridge · @base/ui Native*(@expo/ui)와 별개">
          <SettingsRow label="Selection" onPress={() => void haptics.selection()} />
          <SettingsRow label="Impact light" onPress={() => void haptics.light()} />
          <SettingsRow label="Success" onPress={() => void haptics.success()} />
          <SettingsRow
            label="Error"
            onPress={() => void haptics.error()}
            showSeparator={false}
          />
        </SettingsSection>

        <SettingsSection
          title="브랜드"
          footer="useNativeBrand() · Native* 기본 tint · swift-ui/Compose는 BrandedNativeHost">
          <Text variant="body" tone="secondary">
            accent (interactive.primary): {brand.accent}
          </Text>
          <View style={{ marginTop: theme.spacing.x3 }}>
            <NativeBrandHostDemo />
          </View>
        </SettingsSection>

        <SettingsSection title="Slider" footer="minimumTrackTintColor · thumb = DS primary (override 가능)">
          <Text variant="body" tone="secondary" style={{ marginBottom: theme.spacing.x2 }}>
            값: {sliderValue.toFixed(2)}
          </Text>
          <NativeSlider
            value={sliderValue}
            minimumValue={0}
            maximumValue={1}
            step={0.05}
            onValueChange={setSliderValue}
          />
        </SettingsSection>

        <SettingsSection title="SegmentedControl">
          <NativeSegmentedControl
            values={[...SEGMENTS]}
            selectedIndex={segmentIndex}
            onSelectedIndexChange={(index) => setSegmentIndex(index)}
          />
          <Text variant="caption" tone="muted" style={{ marginTop: theme.spacing.x2 }}>
            선택: {SEGMENTS[segmentIndex]}
          </Text>
        </SettingsSection>

        <SettingsSection
          title="PagerView"
          footer={
            Platform.OS === 'web'
              ? 'Web: ScrollView paging fallback.'
              : 'react-native-pager-view 호환 · ref.setPage()'
          }>
          <NativePagerView
            ref={pagerRef}
            style={{ height: 112, borderRadius: theme.radius.lg, overflow: 'hidden' }}
            initialPage={0}
            onPageSelected={(event) => setPagerIndex(event.nativeEvent.position)}>
            {pagerColors.map((backgroundColor, index) => (
              <View
                key={index}
                style={{
                  flex: 1,
                  backgroundColor,
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: 112,
                }}>
                <Text variant="title" tone="inverse">
                  Page {index + 1}
                </Text>
              </View>
            ))}
          </NativePagerView>
          <Text variant="caption" tone="muted" style={{ marginTop: theme.spacing.x2 }}>
            현재: {pagerIndex + 1} / {PAGER_PAGE_COUNT}
          </Text>
          <View style={{ marginTop: theme.spacing.x2 }}>
            <Button
              label="다음 페이지 (setPage)"
              variant="secondary"
              onPress={() => {
                const next = (pagerIndex + 1) % PAGER_PAGE_COUNT;
                pagerRef.current?.setPage(next);
                setPagerIndex(next);
              }}
            />
          </View>
        </SettingsSection>

        <SettingsSection title="MaskedView" footer="@react-native-masked-view/masked-view 호환">
          <NativeMaskedView
            style={{ height: 72, width: '100%' }}
            maskElement={
              <View
                style={{
                  flex: 1,
                  backgroundColor: '#000',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <RNText style={{ color: '#fff', fontSize: 36, fontWeight: '800' }}>MASK</RNText>
              </View>
            }>
            <View
              style={{
                flex: 1,
                backgroundColor: theme.colors.interactive.primary,
              }}
            />
          </NativeMaskedView>
        </SettingsSection>

        <SettingsSection title="Picker">
          <NativePicker
            selectedValue={pickerValue}
            onValueChange={(value) => {
              if (typeof value === 'string') {
                setPickerValue(value as (typeof PICKER_ITEMS)[number]['value']);
              }
            }}
            items={[...PICKER_ITEMS]}
          />
        </SettingsSection>

        <SettingsSection
          title="DateTimePicker"
          footer={
            Platform.OS === 'android'
              ? 'Android: inline + dialog(버튼). iOS는 항상 inline.'
              : 'mode=date · display=default'
          }>
          <NativeDateTimePicker
            value={pickedDate}
            mode="date"
            presentation="inline"
            onValueChange={(_event, date) => setPickedDate(date)}
          />
          <Text variant="caption" tone="muted" style={{ marginTop: theme.spacing.x2 }}>
            {pickedDate.toLocaleDateString()}
          </Text>
          {Platform.OS === 'android' ? (
            <>
              <View style={{ marginTop: theme.spacing.x3 }}>
                <Button
                  label="Dialog 피커 열기"
                  variant="secondary"
                  onPress={() => setShowAndroidDialogPicker(true)}
                />
              </View>
              {showAndroidDialogPicker ? (
                <NativeDateTimePicker
                  value={pickedDate}
                  mode="time"
                  presentation="dialog"
                  onValueChange={(_event, date) => {
                    setPickedDate(date);
                    setShowAndroidDialogPicker(false);
                  }}
                  onDismiss={() => setShowAndroidDialogPicker(false)}
                />
              ) : null}
            </>
          ) : null}
        </SettingsSection>

        <SettingsSection
          title="BottomSheetModal"
          footer="ref.present() · enablePanDownToClose. 메뉴는 /dev/menu 참고.">
          <Button label="시트 열기" onPress={() => sheetRef.current?.present()} />
        </SettingsSection>
      </SettingsScreen>

      <NativeBottomSheetModal
        ref={sheetRef}
        snapPoints={['35%', '70%']}
        enablePanDownToClose
        onDismiss={() => Alert.alert('Bottom sheet', '닫힘')}>
        <Text variant="title" tone="primary">
          NativeBottomSheetModal
        </Text>
        <Text variant="body" tone="secondary" style={{ marginTop: theme.spacing.x2 }}>
          @expo/ui/community/bottom-sheet 래퍼입니다. 아래로 스와이프하거나 백드롭으로 닫을 수
          있습니다.
        </Text>
        <Pressable
          onPress={() => sheetRef.current?.dismiss()}
          style={{ marginTop: theme.spacing.x4 }}>
          <Text variant="body" tone="interactive">
            dismiss()
          </Text>
        </Pressable>
      </NativeBottomSheetModal>
    </NativeBottomSheetProvider>
  );
}
