# UI 패턴 카탈로그

자주 쓰는 조합. **껍데기 = DS**, **컨trol = Native***, **조립 = mobile-ui patterns**.

## 레이아웃 SSOT

| 층 | 컴포넌트 | 역할 |
|----|----------|------|
| Screen shell | `ContentScreen` | Safe area, 스크롤, `horizontalInset`, `ScreenInsetsProvider` |
| Inset (px) | `resolveScreenInsets` · `useScreenInsets` | 스크롤 패딩 ↔ grouped `Section` bleed **한 소스** |
| Section | `Section` | `appearance`: **plain** (필드 나열) · **grouped** (흰 리스트 박스) |
| 레시피 alias | `FormSection` · `SettingsSection` | plain / grouped thin wrapper |

`ContentScreen` props:

- `horizontalInset`: `'x6' \| 'none' \| …` — 스크롤 가로 패딩
- `keyboardAvoiding` — 폼 키보드 (`FormScreen` 기본)
- `includeTopInset` — 상단 safe area (`SettingsScreen` 기본)

## Design System (`@base/design-system`)

| 패턴 | 컴포넌트 | 용도 |
|------|----------|------|
| 레이아웃 | `Stack`, `HStack`, `VStack`, `Spacer` | gap·flex 간격 |
| 구분선 | `Divider` | 리스트 구분 (`insetStart`) |
| 화면 제목 | `ScreenHeader` | title + subtitle |
| 상태 칩 | `Badge` | neutral / primary / success / error |
| 빈 화면 | `EmptyState` | title + message + optional CTA |
| 아이콘 탭 | `IconButton` | 44pt 터치 · ghost / filled |
| 카드 | `Surface` | default / elevated / glassFallback |
| CTA | `Button` | primary / secondary / ghost |
| 상단 바 | `useNativeHeaderScreen` · `NativeHeaderTextButton` | Expo Router 네이티브 stack header |

## Mobile UI (`@base/ui`)

| 패턴 | 컴포넌트 | 용도 |
|------|----------|------|
| 스크롤 화면 | `ContentScreen` | shell + inset provider |
| 섹션 | `Section` | plain · grouped |
| 필수 · 선택 동의 | `ConsentBlock` + `ConsentRow` | grouped Section |
| 라벨 + 슬롯 | `LabeledControl` | hint / error / required |
| 네이티브 필드 | `NativeField` | LabeledControl + `NativePicker` 등 |
| 목록 행 | `ListRow` | leading/trailing/chevron |
| 폼 (레시피) | `FormScreen` + `FormSection` + `FormField` | RN TextInput |
| 설정 (레시피) | `SettingsScreen` + `SettingsSection` + `SettingsRow` | Switch · navigation |
| 네이티브 컨trol | `Native*` | community 8종 + brand tint |

### 권장 조합

```tsx
// 폼 (간단 · 데모)
<FormScreen title="프로필" keyboardAvoiding>
  <FormSection title="기본">
    <FormField label="이름" value={name} onChangeText={setName} />
  </FormSection>
</FormScreen>

// 폼 (Zod + react-hook-form — 프로덕션 auth 등)
const form = useAppForm(schema, { defaultValues: { … } });
<FormFieldControl control={form.control} name="email" label="이메일" />
<FormActions onPrimaryPress={() => void form.handleSubmit(onValid)()} primaryLoading={form.formState.isSubmitting} />

// 설정 · 리스트
<SettingsScreen title="설정" horizontalInset="none">
  <SettingsSection title="일반">
    <SettingsRow label="알림" switch={{ value, onValueChange: setV }} />
  </SettingsSection>
</SettingsScreen>

// 또는 Section 직접
<ContentScreen title="목록">
  <Section appearance="grouped" title="섹션">
    <ListRow title="항목" onPress={…} />
  </Section>
</ContentScreen>
```

Dev: `/dev/design-components`, `/dev/form`, `/dev/settings`.

## 예시 화면 (`apps/base/features/dev/screens/examples/`)

| Dev 경로 | 내용 |
|----------|------|
| `/dev/examples/profile` | 프로필 편집 · Avatar · NativePicker · DateTime |
| `/dev/examples/notifications` | 알림 · Segmented · SettingsRow · ListRow |
| `/dev/examples/reader` | 독서 설정 · Slider · EmptyState |
| `/dev/examples/quick-actions` | 문서 목록 · NativeMenu · BottomSheet |
| `/dev/examples/carrot-write` | 중고거래 글쓰기 · Segmented · Picker · header 완료 |
