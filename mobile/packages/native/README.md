# @base/native

**Bridge / Native modules** — 디바이스·OS 기능. `@base/ui`의 `@expo/ui` **컨트롤 래퍼**와는 별개입니다.

| 영역 | `@base/ui` | `@base/native` |
|------|------------|----------------|
| 역할 | 화면 패턴, Form, **Native\*** picker/slider… | 햅틱, linking, device, permissions |
| 예 | `NativeSlider`, `ContentScreen` | `haptics.success()`, `openExternalUrl` |

## API

```ts
import { haptics, openExternalUrl, getDeviceSummary } from '@base/native';

await haptics.selection();
await haptics.success();
await openExternalUrl('https://docs.expo.dev/');
const info = getDeviceSummary();
```

## TODO

- `requestNativePermission` — camera, photos, location, notifications
- Universal links / intent filters 정리
