import { useCallback, useMemo, useState } from 'react';
import { Alert, Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Text, useTheme } from '@base/mobile-design-system';
import {
  FormField,
  FormScreen,
  FormSection,
  ListRow,
  NativeField,
  NativeHeaderTextButton,
  NativePicker,
  NativeSegmentedControl,
  useNativeHeaderScreen,
} from '@base/mobile-ui';

const DEAL_TYPES = ['판매', '나눔', '구매'] as const;

const CATEGORIES = [
  { label: '카테고리 선택', value: '' },
  { label: '디지털기기', value: 'digital' },
  { label: '가구/인테리어', value: 'furniture' },
  { label: '생활가전', value: 'appliance' },
  { label: '스포츠/레저', value: 'sports' },
  { label: '기타', value: 'other' },
] as const;

const LOCATIONS = [
  { label: '역삼동', value: 'yeoksam' },
  { label: '서초동', value: 'seocho' },
  { label: '망원동', value: 'mangwon' },
] as const;

export function CarrotWriteExampleScreen() {
  const theme = useTheme();
  const router = useRouter();

  const [dealIndex, setDealIndex] = useState(0);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]['value']>('');
  const [body, setBody] = useState('');
  const [location, setLocation] = useState<(typeof LOCATIONS)[number]['value']>('yeoksam');
  const [photoCount] = useState(0);

  const isShare = dealIndex === 1;
  const canSubmit = title.trim().length > 0 && body.trim().length >= 4 && category !== '';

  const locationLabel = LOCATIONS.find((l) => l.value === location)?.label ?? '동네 선택';

  const submit = useCallback(() => {
    if (!canSubmit) {
      Alert.alert('입력 확인', '제목, 카테고리, 내용(4자 이상)을 확인해 주세요.');
      return;
    }
    const deal = DEAL_TYPES[dealIndex];
    const priceLine = isShare ? '나눔' : price.trim() ? `₩ ${price.trim()}` : '가격 미입력';
    Alert.alert('등록됨', `${deal} · ${title}\n${priceLine}\n${locationLabel}`, [
      { text: '확인', onPress: () => router.back() },
    ]);
  }, [body, canSubmit, dealIndex, isShare, locationLabel, price, router, title]);

  const headerRight = useCallback(
    () => (
      <NativeHeaderTextButton label="완료" onPress={submit} disabled={!canSubmit} />
    ),
    [canSubmit, submit],
  );

  useNativeHeaderScreen({
    title: '글쓰기',
    headerRight,
  });

  const priceHint = useMemo(() => {
    if (isShare) return '나눔 글은 가격을 입력하지 않아요.';
    return dealIndex === 2 ? '희망 가격을 입력하세요.' : '₩ 단위 · 숫자만';
  }, [dealIndex, isShare]);

  return (
    <FormScreen>
      <FormSection title="사진" footer="당근 글쓰기 흐름 · 사진 영역은 플레이스홀더">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="사진 추가"
          onPress={() => Alert.alert('사진', '카메라/앨범 연동은 앱에서 구현')}
          style={({ pressed }) => ({
            borderWidth: 1,
            borderStyle: 'dashed',
            borderColor: theme.colors.border.default,
            borderRadius: theme.radius.lg,
            paddingVertical: theme.spacing.x8,
            alignItems: 'center',
            opacity: pressed ? 0.7 : 1,
            marginBottom: theme.spacing.x2,
          })}>
          <Text variant="title" tone="muted">
            +
          </Text>
          <Text variant="caption" tone="muted" style={{ marginTop: theme.spacing.x2 }}>
            {photoCount}/10
          </Text>
        </Pressable>
      </FormSection>

      <FormSection title="거래 방식">
        <NativeSegmentedControl
          values={[...DEAL_TYPES]}
          selectedIndex={dealIndex}
          onSelectedIndexChange={setDealIndex}
        />
        {!isShare ? (
          <View style={{ marginTop: theme.spacing.x4 }}>
            <FormField
              label="가격"
              hint={priceHint}
              value={price}
              onChangeText={setPrice}
              keyboardType="number-pad"
              placeholder="0"
              style={{ marginBottom: 0 }}
            />
          </View>
        ) : (
          <Text variant="caption" tone="muted" style={{ marginTop: theme.spacing.x3 }}>
            {priceHint}
          </Text>
        )}
      </FormSection>

      <FormSection title="글 내용">
        <FormField
          label="제목"
          placeholder="글 제목"
          value={title}
          onChangeText={setTitle}
          maxLength={40}
          hint={`${title.length}/40`}
        />
        <NativeField label="카테고리">
          <NativePicker
            selectedValue={category}
            onValueChange={(v) => typeof v === 'string' && setCategory(v as typeof category)}
            items={[...CATEGORIES]}
          />
        </NativeField>
        <FormField
          label="자세한 설명"
          placeholder="구매 시기, 브랜드/모델명, 하자 유무 등을 적어 주세요."
          value={body}
          onChangeText={setBody}
          multiline
          style={{ marginBottom: 0 }}
        />
      </FormSection>

      <FormSection title="거래 희망 장소">
        <ListRow
          title="장소"
          value={locationLabel}
          showChevron
          onPress={() => {
            const idx = LOCATIONS.findIndex((l) => l.value === location);
            const next = LOCATIONS[(idx + 1) % LOCATIONS.length];
            setLocation(next.value);
          }}
          showSeparator={false}
        />
      </FormSection>

      <Text variant="caption" tone="muted" style={{ marginTop: theme.spacing.x2 }}>
        실제 당근마켓 UI가 아닌, 동일한 입력 단계를 DS + Native 컨트롤로 구성한 데모입니다.
      </Text>
    </FormScreen>
  );
}
