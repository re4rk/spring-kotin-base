import { useRef, useState } from 'react';
import { Alert, Platform, Pressable, View } from 'react-native';
import { Button, Text, useTheme } from '@base/mobile-design-system';
import {
  NativeBottomSheetModal,
  NativeBottomSheetProvider,
  NativeDateTimePicker,
  NativePicker,
  NativeSegmentedControl,
  NativeSlider,
  SettingsScreen,
  SettingsSection,
  type NativeBottomSheetRef,
} from '@base/mobile-ui';

const PICKER_ITEMS = [
  { label: '사과', value: 'apple' },
  { label: '바나나', value: 'banana' },
  { label: '체리', value: 'cherry' },
] as const;

const SEGMENTS = ['전체', '초안', '게시'];

export function NativeUiDemoScreen() {
  const theme = useTheme();
  const sheetRef = useRef<NativeBottomSheetRef>(null);

  const [sliderValue, setSliderValue] = useState(0.35);
  const [segmentIndex, setSegmentIndex] = useState(0);
  const [pickerValue, setPickerValue] = useState<(typeof PICKER_ITEMS)[number]['value']>('apple');
  const [pickedDate, setPickedDate] = useState(() => new Date());
  const [showAndroidDialogPicker, setShowAndroidDialogPicker] = useState(false);

  return (
    <NativeBottomSheetProvider>
      <SettingsScreen
        title="네이티브 UI"
        subtitle="@expo/ui community drop-ins · @base/mobile-ui 래퍼">
        <SettingsSection title="Slider" footer="NativeSlider → @expo/ui/community/slider">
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
