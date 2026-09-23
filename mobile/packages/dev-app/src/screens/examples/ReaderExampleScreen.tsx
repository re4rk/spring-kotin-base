import { useState } from 'react';
import { Alert, View } from 'react-native';
import { Button, EmptyState, Text, useTheme } from '@base/mobile-design-system';
import {
  ContentScreen,
  ContentSection,
  NativeSlider,
  NativeSegmentedControl,
} from '@base/mobile-ui';

const MODES = ['시스템', '라이트', '다크'];

export function ReaderExampleScreen() {
  const theme = useTheme();
  const [modeIndex, setModeIndex] = useState(0);
  const [fontScale, setFontScale] = useState(0.55);
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  const sampleTitle = '별 헤는 밤';

  return (
    <ContentScreen variant="settings" title="독서" subtitle="EmptyState · Slider · Segmented · CTA">
      <ContentSection variant="form" title="표시">
        <Text variant="label" tone="secondary" style={{ marginBottom: theme.spacing.x2 }}>
          테마
        </Text>
        <NativeSegmentedControl
          values={[...MODES]}
          selectedIndex={modeIndex}
          onSelectedIndexChange={setModeIndex}
        />
        <Text variant="label" tone="secondary" style={{ marginTop: theme.spacing.x5, marginBottom: theme.spacing.x2 }}>
          글자 크기 · NativeSlider
        </Text>
        <NativeSlider
          value={fontScale}
          minimumValue={0.35}
          maximumValue={1}
          step={0.05}
          onValueChange={setFontScale}
        />
        <Text variant="caption" tone="muted" style={{ marginTop: theme.spacing.x2 }}>
          미리보기 scale: {fontScale.toFixed(2)}
        </Text>
        <View
          style={{
            marginTop: theme.spacing.x4,
            padding: theme.spacing.x4,
            borderRadius: theme.radius.lg,
            backgroundColor: theme.colors.surface.elevated,
          }}>
          <Text
            variant="body"
            tone="primary"
            style={{ fontSize: 14 + fontScale * 12, lineHeight: 22 + fontScale * 10 }}>
            {sampleTitle} — 권력과 부는 절대로 같이 갈 수 없다.
          </Text>
        </View>
      </ContentSection>

      <ContentSection variant="form" title="북마크">
        {bookmarks.length === 0 ? (
          <EmptyState
            title="저장한 구절 없음"
            message="읽다가 마음에 드는 문장을 북마크해 보세요."
            actionLabel="샘플 추가"
            onAction={() => setBookmarks(['첫 번째 구절'])}
          />
        ) : (
          <View style={{ gap: theme.spacing.x3 }}>
            {bookmarks.map((line) => (
              <Text key={line} variant="body" tone="primary">
                · {line}
              </Text>
            ))}
            <Button
              label="비우기"
              variant="secondary"
              onPress={() => setBookmarks([])}
            />
          </View>
        )}
      </ContentSection>

      <Button
        label="읽기 시작 (데모)"
        variant="primary"
        onPress={() => Alert.alert('독서', `${MODES[modeIndex]} · scale ${fontScale.toFixed(2)}`)}
      />
    </ContentScreen>
  );
}
