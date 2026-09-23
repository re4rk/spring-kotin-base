# 로드맵 · 체크리스트

> 상태: **완료** `[x]` · **부분** `[~]` · **미착수** `[ ]`  
> 마지막 정리: 코드베이스 기준 (Dev 허브 + `@base/mobile-ui` export)

---

## 최종 목표 (Definition of Done)

앱 전체가 아래를 만족할 때 “네이티브 우선 + 브랜드 통일” 1차 목표 달성으로 본다.

1. **입력·선택·메뉴·시트**  
   - 신규 화면은 community `Native*` 또는 (명시적 예외 화면만) swift-ui/Compose 블록 사용  
   - RN `TextInput`만 쓰는 폼은 **예외 목록**에 없으면 `Native*` / expo TextField로 교체

2. **브랜드**  
   - 모든 `Native*` / `BrandedNativeHost`가 DS 토큰 기본 tint 사용 (override는 의도적일 때만)  
   - destructive·success 색도 `useNativeBrand` (또는 후속 API)로 일관

3. **템플릿**  
   - `FormScreen` / `SettingsScreen`이 “라벨 DS + 컨trol Native” 조합의 **기본 레시피** 문서화·데모 반영

4. **품질**  
   - `npm run lint` 유지  
   - `typecheck` 기존 이슈 해소 (Expo Router `DevRouter`, web hook 등)  
   - iOS · Android 실기/에뮬에서 `/dev/native-ui` 회귀 확인

5. **문서**  
   - 이 `docs/`와 패키지 README가 **단일 출처** — 새 Native 래퍼 추가 시 체크리스트 갱신

---

## A. 모노레포 · Dev 인프라

| 항목 | 상태 | 비고 |
|------|------|------|
| `apps/production` + `packages/*` workspace | [x] | |
| `/dev` 임베드 (`__DEV__`, 설정 → Dev) | [x] | `packages/dev-app` |
| Dev 허브 목록 (`getDevMenuItems`) | [x] | 5항목 |
| Standalone `apps/dev` (선택) | [x] | 동일 데모 re-export |
| `/dev/feed`, `/dev/liquid-glass` 라우트 | [~] | 파일 있음, 허브 미등록 |

---

## B. Design System (`@base/mobile-design-system`)

| 항목 | 상태 | 비고 |
|------|------|------|
| light/dark 테마 · palette | [x] | |
| Text · Button · Surface · Stack | [x] | RN 기반 껍데기 |
| `DesignSystemProvider` / `useTheme` | [x] | NativeBrand의 출처 |
| 타이포·spacing·radius 토큰 | [x] | |
| 네이티브 컨trol용 **semantic token** (accent/destructive alias) | [~] | `interactive.primary` 재사용 중, 전용 alias 없음 |

---

## C. `@expo/ui` community → `Native*` (8/8)

| community | `Native*` | DS brand 기본값 | Dev |
|-----------|-----------|-----------------|-----|
| slider | `NativeSlider` | [x] track/thumb | [x] `/dev/native-ui` |
| segmented-control | `NativeSegmentedControl` | [x] tint + appearance | [x] |
| picker | `NativePicker` | [ ] accent API 없음 | [x] |
| datetime-picker | `NativeDateTimePicker` | [x] accent + themeVariant | [x] |
| bottom-sheet | `NativeBottomSheet*` | [ ] 시스템 Material/Swift sheet | [x] modal 데모 |
| menu | `NativeMenu` | [ ] (시스템 tint) | [x] `/dev/menu` |
| pager-view | `NativePagerView` | [ ] | [x] web ScrollView fallback |
| masked-view | `NativeMaskedView` | [ ] | [x] |

| 항목 | 상태 |
|------|------|
| `packages/ui` export 정리 | [x] |
| PopoverMenu (JS) 제거 | [x] |

---

## D. 브랜드 브릿지 (`useNativeBrand`)

| 항목 | 상태 | 비고 |
|------|------|------|
| `useNativeBrand` / `nativeBrandFromTheme` | [x] | `packages/ui/src/brand` |
| Slider / Segmented / DateTime 기본 tint | [x] | prop override 가능 |
| Picker / Menu / BottomSheet brand hook | [ ] | 플랫폼별 API 조사 필요 |
| `destructive` → NativeMenu actions | [~] | 앱에서 attributes 전달, tint 매핑 없음 |
| `BrandedNativeHost` (iOS/Android/web) | [x] | |
| Dev: Host + 네이티브 Button 데모 | [x] | `NativeBrandHostDemo.*` |

---

## E. UI 템플릿 (`@base/mobile-ui`)

| 항목 | 상태 | 비고 |
|------|------|------|
| FormScreen · FormSection · FormField · FormActions | [x] | FormField = RN `TextInput` |
| SettingsScreen · SettingsRow · SettingsSection | [x] | Row switch = RN `Switch` (OS native) |
| Form/Settings 데모 | [x] | `/dev/form`, `/dev/settings` |
| FormField → expo TextField / swift-ui (플랫폼) | [ ] | 최종 목표 1번 |
| Settings 템플릿 + `Native*` 조합 가이드 | [~] | 문서만, 코드 패턴 미정립 |

---

## F. Glass · 기타

| 항목 | 상태 | 비고 |
|------|------|------|
| `GlassSurface` · `LiquidGlassScreen` | [x] | `expo-glass-effect` ui 패키지만 |
| `useGlassTone` | [x] | DS text tone 연동 |
| InfiniteScrollView · hook | [x] | `/dev/feed` (허브外) |

---

## G. swift-ui / jetpack-compose (2층 네이티브)

| 항목 | 상태 | 비고 |
|------|------|------|
| `BrandedNativeHost` + 단일 Button 데모 | [x] | Dev only |
| 예시 Form/List 화면 (platform split) | [ ] | “설정형” 1화면 목표 |
| `@base/mobile-ui` thin wrapper (Form, Toggle, …) | [ ] | 필요 시 — community 우선 |
| Web 전략 (DS fallback) | [~] | 문서화됨, 화면별 정책 미정 |

---

## H. 툴링 · CI

| 항목 | 상태 | 비고 |
|------|------|------|
| `npm run lint` | [x] | |
| `npm run typecheck` | [~] | `settings.tsx` DevRouter, `useClientOnlyValue.web.ts` 등 |
| Android / iOS Dev 수동 QA 체크리스트 | [~] | 에뮬 `Medium_Phone_API_36.1` 등 — 문서만 |

---

## 권장 다음 작업 (우선순위)

1. **FormField** — iOS/Android에서 `@expo/ui` TextField 또는 community + DS 라벨 패턴  
2. **`useNativeBrand.destructive`** → `NativeMenu` / 행 destructive와 가이드 한 줄  
3. **Dev 허브** — `feed`, `liquid-glass` 등록 또는 라우트 정리  
4. **typecheck** 깨진 2건 수정  
5. **swift-ui Form 1화면** — `BrandedNativeHost` + platform split 샘플 (설정 하위 화면 후보)

---

## 진행률 (대략)

| 영역 | 완료도 |
|------|--------|
| community 8종 래퍼 | **100%** |
| brand 자동 tint (community) | **~50%** (3/8 + Host) |
| 템플릿 ↔ Native 조합 | **~30%** |
| swift-ui/Compose 화면 | **~10%** (데모 버튼만) |
| 문서 · Dev | **이 문서 + `/dev`** |

**1차 최종 목표**까지: community + brand 기본값 + Form/Settings Native화 + QA · typecheck 정리.
