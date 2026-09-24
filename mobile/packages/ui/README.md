# @base/ui

Expo 앱 여러 개가 공유하는 **React Native UI·훅** 패키지입니다. `@base/design-system` 위에 올립니다.

## 구조

```
src/
  glass/       isLiquidGlassReady (내부), useGlassTone (expo-glass-effect)
  layout/      screenInsets, ScreenInsetsContext
  components/  patterns/*, form/*, settings/*, menu/*, native/*, GlassSurface, …
```

`expo-glass-effect`는 이 패키지 **dependencies**에만 둡니다. Expo 앱 루트 `package.json`에는 넣지 않아도 workspace 설치 시 hoisting 됩니다.

앱별 화면·API·mock 데이터는 각 Expo 앱(`mobile/app/` 또는 추후 `mobile/apps/*`)에 둡니다.

## 사용

공통 패턴 (`components/patterns/`): `ContentScreen`, `Section` (`FormSection` / `SettingsSection` alias), `LabeledControl`, `NativeField`, `ListRow`. Inset SSOT → `layout/screenInsets.ts`. 상세 → [`docs/patterns.md`](../../docs/patterns.md).

폼 템플릿:

```tsx
import {
  FormScreen,
  FormSection,
  FormField,
  FormFieldControl,
  FormActions,
  useAppForm,
} from '@base/ui';
import { z } from 'zod';

// controlled (데모·필드 1~2개)
<FormField label="이름" value={name} onChangeText={setName} />

// Zod + react-hook-form
const schema = z.object({ email: z.string().email() });
const form = useAppForm(schema, { defaultValues: { email: '' } });
<FormFieldControl control={form.control} name="email" label="이메일" />
<FormActions primaryLabel="저장" onPrimaryPress={() => void form.handleSubmit(onValid)()} />
```

`@expo/ui` community 래퍼 (`components/native/`):

| Export | `@expo/ui` |
|--------|------------|
| `NativeSlider` | `community/slider` |
| `NativeSegmentedControl` | `community/segmented-control` |
| `NativePicker` | `community/picker` (`items` 배열 API) |
| `NativeDateTimePicker` | `community/datetime-picker` |
| `NativeBottomSheet` / `NativeBottomSheetModal` | `community/bottom-sheet` |
| `NativePagerView` | `community/pager-view` |
| `NativeMaskedView` | `community/masked-view` |
| `NativeMenu` | `community/menu` |

community **8종**은 위로 커버됩니다. `@expo/ui/swift-ui` · `jetpack-compose`는 Host/Modifier 기반 별도 API입니다.

### 브랜드 + 네이티브

`DesignSystemProvider` 안에서 `useNativeBrand()`가 DS `interactive.primary` 등을 네이티브 tint로 매핑합니다. `NativeSlider` · `NativeSegmentedControl` · `NativeDateTimePicker`는 prop을 생략하면 자동 적용됩니다. SwiftUI/Compose 블록은 `BrandedNativeHost`(`seedColor`)로 감쌉니다.

```tsx
import { useNativeBrand, BrandedNativeHost, NativeSlider } from '@base/ui';

const brand = useNativeBrand();
<NativeSlider value={0.5} onValueChange={setV} />
<BrandedNativeHost matchContents>{/* @expo/ui/swift-ui children */}</BrandedNativeHost>
```

Dev 앱에서 **설정 → 컴포넌트 & 템플릿 → Dev → 네이티브 UI** (`/dev/native-ui`)로 확인할 수 있습니다.

네이티브 메뉴 (iOS SwiftUI Menu):

```tsx
import { NativeMenu } from '@base/ui';

<NativeMenu
  actions={[
    { id: 'edit', label: '수정' },
    { id: 'delete', label: '삭제', destructive: true },
  ]}
  onAction={(id) => …}
>
  <Pressable><Text>⋯</Text></Pressable>
</NativeMenu>
```

설정 화면 템플릿:

```tsx
import { SettingsScreen, SettingsSection, SettingsRow } from '@base/ui';

<SettingsScreen subtitle="…">
  <SettingsSection title="일반">
    <SettingsRow label="알림" switch={{ value, onValueChange: setValue }} showSeparator={false} />
  </SettingsSection>
</SettingsScreen>
```

다른 앱에서 쓰려면 workspace에 `"@base/ui": "*"`를 추가하고 Metro `watchFolders`에 `packages/`가 포함되면 됩니다.
