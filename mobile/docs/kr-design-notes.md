# 국내 서비스 톤 (Design System)

DS v2 톤은 **iOS 기본 그레이·SF 스케일**에서 벗어나, 국내에서 많이 참고하는 **핀테크·슈퍼앱 UI 패턴**을 semantic token으로 옮긴 것입니다. 특정 회사 UI를 복제한 것은 아닙니다.

## 참고한 패턴 (추상화)

| 영역 | 방향 |
|------|------|
| 배경 | 페이지 `#F2F4F6`, 카드 `#FFFFFF` + hairline border |
| Primary | `#3182F6` 계열 (국내 핀테크 CTA 블루) |
| 본문색 | `#191F28` / `#333D4B` (순수 검정 지양) |
| 보조 텍스트 | `#6B7684`, `#8B95A1` |
| 타이포 | 26/22/18/16/13, 제목 letter-spacing 살짝 타이트 |
| CTA | min 52pt, pill(`radius.lg`), label semibold |
| 설정 섹션 | uppercase 제거 · 13pt muted 섹션 제목 |
| 리스트 행 | min 56pt |

## 코드 위치

- `packages/design-system/src/tokens/*`
- `packages/design-system/src/theme/light.ts` · `dark.ts`
- `Button`, `Surface`, `Badge`, `ScreenHeader`

다크 모드도 **흰 primary 버튼** 대신 **블루 primary**를 유지합니다.

## Native brand

`useNativeBrand()`는 DS `interactive.primary`를 그대로 `@expo/ui` tint에 매핑하므로, DS 톤 변경 시 네이티브 컨trol accent도 함께 맞춰집니다.
