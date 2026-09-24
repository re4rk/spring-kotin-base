# UI 패턴 카탈로그

자주 쓰는 조합. **껍데기 = DS**, **컨trol = Native***, **조립 = mobile-ui patterns**.

## Design System (`@base/mobile-design-system`)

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
| 상단 바 | `useNativeHeaderScreen` · `NativeHeaderTextButton` | Expo Router **네이티브** stack header (DS TopNavigation ❌) |

## Mobile UI (`@base/mobile-ui`)

| 패턴 | 컴포넌트 | 용도 |
|------|----------|------|
| 스크롤 화면 | `ContentScreen` | `variant`: form · settings · scroll |
| 폼 섹션 | `FormSection` | 제목·푸터 + 필드 **나열** (흰 박스 없음) |
| 리스트 그룹 | `ContentSection` | `SettingsRow` / `ListRow` 흰 그룹 + hairline |
| 라벨 + 슬롯 | `LabeledControl` | hint / error / required |
| 네이티브 필드 | `NativeField` | LabeledControl + `NativePicker` 등 |
| 목록 행 | `ListRow` | leading/trailing/chevron |
| 폼 (레시피) | `FormScreen` + `FormSection` + `FormField` | RN TextInput |
| 설정 (레시피) | `SettingsScreen` + `SettingsSection` + `SettingsRow` | Switch · navigation |
| 네이티브 컨trol | `Native*` | community 8종 + brand tint |

### 권장 조합

```tsx
// 폼 — 텍스트
<FormScreen title="프로필">
  <FormSection title="기본">
    <FormField label="이름" value={name} onChangeText={setName} />
  </FormSection>
</FormScreen>

// 폼 — 네이티브 피커
<FormScreen title="프로필">
  <FormSection title="선호">
    <NativeField label="과일" required>
      <NativePicker selectedValue={v} onValueChange={setV} items={items} />
    </NativeField>
  </FormSection>
</FormScreen>

// 커스텀 스크롤 화면
<ContentScreen variant="scroll" title="목록">
  <ContentSection variant="settings" title="섹션">
    <ListRow title="항목" onPress={…} />
  </ContentSection>
</ContentScreen>
```

Dev: `/dev/design-components`, `/dev/form`, `/dev/settings`.

## 예시 화면 (`packages/dev-app/src/screens/examples/`)

| Dev 경로 | 내용 |
|----------|------|
| `/dev/examples/profile` | 프로필 편집 · Avatar · NativePicker · DateTime |
| `/dev/examples/notifications` | 알림 · Segmented · SettingsRow · ListRow |
| `/dev/examples/reader` | 독서 설정 · Slider · EmptyState |
| `/dev/examples/quick-actions` | 문서 목록 · NativeMenu · BottomSheet |
| `/dev/examples/carrot-write` | 중고거래 글쓰기 · Segmented · Picker · header 완료 |
