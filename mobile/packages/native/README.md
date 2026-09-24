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

await captureAndStorePhoto(); // 카메라 → documentDirectory/photos
await pickAndStorePhotosFromLibrary({ allowsMultipleSelection: true });
const photos = await listStoredPhotos();
```

Expo Go에서 카메라·저장 가능 (`expo-image-picker` + `expo-file-system/legacy`).

## TODO

- `requestNativePermission` — camera, photos, location, notifications
- Universal links / intent filters 정리
