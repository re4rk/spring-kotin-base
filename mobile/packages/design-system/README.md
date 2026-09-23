# @base/mobile-design-system

React Native(Expo)용 디자인 시스템입니다. 흔히 쓰는 **토큰 → 테마 → 프리미티브 컴포넌트** 구조입니다.

## 구조

```
src/
  tokens/     spacing (4pt grid), radius, typography, palette
  theme/      light / dark semantic colors
  context/    DesignSystemProvider, useTheme()
  components/ Text, Surface, Button, Stack
```

## 사용

```tsx
import {
  DesignSystemProvider,
  Text,
  Button,
  Stack,
  useTheme,
} from '@base/mobile-design-system';

// app/_layout.tsx
<DesignSystemProvider>
  {children}
</DesignSystemProvider>

// 화면
<Text variant="title" tone="primary">제목</Text>
<Button label="확인" variant="primary" onPress={...} />
```

## 규칙

- UI 코드에서 **hex 직접 사용 지양** → `useTheme().colors.*` 또는 `Text` `tone`
- 간격은 **spacing 토큰** (`x4`, `x6` …)
- 모서리는 **radius 토큰** (`md`, `2xl` …)
- 타이포는 **Text variant** (`display`, `title`, `body`, `label`, `caption`)

웹 `@base/design-system`(SEED)과는 별 패키지이며, 시각 토큰만 유사하게 맞춰 두었습니다.
