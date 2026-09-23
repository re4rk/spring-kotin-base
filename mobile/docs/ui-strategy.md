# UI 전략: 시스템 UI 우선 + 브랜드 통일

## 한 줄 목표

**컨트롤·인터랙션은 OS 네이티브(`@expo/ui`)에 맡기고, 앱이 “우리 제품”처럼 보이게 하는 것은 `@base/mobile-design-system` 토큰으로 통일한다.**

픽셀 단위로 iOS/Android/Web을 한 컴포넌트로 똑같이 만드는 것이 아니라, **같은 primary 색·같은 문구 계층·같은 간격**을 유지하면서 **행·피커·슬라이더 실루엣은 플랫폼에 맡긴다.**

---

## 레이어 (무엇을 어디에 둘지)

```
┌─────────────────────────────────────────────────────────┐
│  앱 화면 (apps/production)                               │
├─────────────────────────────────────────────────────────┤
│  @base/mobile-ui — 템플릿·래퍼·Glass·무한스크롤          │
│    Form* / Settings* / Native* / BrandedNativeHost      │
├─────────────────────────────────────────────────────────┤
│  @base/mobile-design-system — 토큰·Text·Button·Surface  │
│    (브랜드 계약의 단일 출처)                               │
├─────────────────────────────────────────────────────────┤
│  @expo/ui community — Slider, Picker, Menu, …           │
│  @expo/ui swift-ui / jetpack-compose — Host + Form/List │
└─────────────────────────────────────────────────────────┘
```

### 1. 껍데기 · 카피 · 레이아웃 → **Design System (RN)**

- 화면 배경, 타이틀, 본문, CTA 문구, 카드(`Surface`), 커스텀 `Button`
- 간격·radius·타이포 스케일
- **Web**은 네이티브 Host가 없는 구간이 많아 DS 비중이 더 큼

### 2. 단일 컨트rol · 시스템 동작 → **`@expo/ui` community + `Native*`**

- Slider, SegmentedControl, Picker, DateTimePicker, Menu, BottomSheet, PagerView, MaskedView
- `@base/mobile-ui`의 `Native*`는 **import 경로·이름 통일** + **`useNativeBrand()` 기본 tint**

### 3. “설정 앱 같은” 덩어리 UI (선택) → **SwiftUI / Compose + `BrandedNativeHost`**

- iOS: `@expo/ui/swift-ui` (`Host`, `Form`, `List`, …)
- Android: `@expo/ui/jetpack-compose`
- 브랜드: `BrandedNativeHost`의 **`seedColor`** = DS `interactive.primary`
- **별도 DS 패키지는 만들지 않음** — 토큰은 design-system 하나만

---

## 브랜드 통일 방법 (두 번째 DS ❌)

| DS 토큰 | 네이티브에 쓰는 곳 |
|---------|-------------------|
| `colors.interactive.primary` | Slider track/thumb, Segmented `tintColor`, DateTime `accentColor`, Host `seedColor` |
| `colors.interactive.primaryPressed` | (예약) 눌림 상태 매핑 확장 |
| `colors.status.error` | destructive 메뉴·행 (예약: `NativeMenu` destructive와 문서 정렬) |
| `scheme` (light/dark) | DateTime `themeVariant`, Segmented `appearance`, Glass 톤 |

API:

- **`useNativeBrand()`** — `DesignSystemProvider` 안에서 accent/seedColor 등 한 객체
- **`nativeBrandFromTheme(theme)`** — Provider 밖(테스트·Storybook)용
- **`BrandedNativeHost`** — swift-ui / Compose children 감쌀 때

명시 prop(`accentColor`, `tintColor`, …)을 넘기면 **그 값이 DS 기본값보다 우선**한다.

---

## 화면 조립 패턴 (권장)

1. **Settings / Form 템플릿**으로 섹션·라벨·간격 (DS)
2. **값 입력·선택 UI**는 `Native*` (community)
3. **전체가 OS Form/List여야 하는 화면**만 `BrandedNativeHost` + platform 파일 (`.ios.tsx` / `.android.tsx`)
4. **Liquid Glass**는 iOS 26+ 보조 수단 (`GlassSurface`, `LiquidGlassScreen`) — 네이티브 컨trol 대체 아님

---

## 하지 않는 것

- JS로 그린 **PopoverMenu** 같은 커스텀 오버레이 메뉴 (제거됨 → **`NativeMenu`만**)
- community 8종을 **또 다른 props API**로 재발명
- swift-ui/compose를 **DS Button과 하나의 컴포넌트로** 억지 merge

---

## Dev에서 검증

| 경로 | 확인 내용 |
|------|-----------|
| `/dev/native-ui` | community 래퍼 + `useNativeBrand` + `BrandedNativeHost` 데모 |
| `/dev/menu` | `NativeMenu` |
| `/dev/form`, `/dev/settings` | DS 템플릿 + (향후) Native 필드 연동 |
| `/dev/design-components` | DS 기본 컴포넌트 |

---

## 관련 패키지 README

- [`packages/ui/README.md`](../packages/ui/README.md) — export·코드 예시
- [`packages/design-system`](../packages/design-system) — 토큰·테마
