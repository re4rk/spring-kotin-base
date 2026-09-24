import { getFlowExampleMenuDefinitions } from './flowExampleRegistry';

export type DevMenuItem = {
  id: string;
  title: string;
  description: string;
  href: string;
};

const demoDefinitions = [
  {
    id: 'design-components',
    title: '디자인 컴포넌트',
    description: 'Text · Button · Surface · Stack · GlassSurface',
    segment: 'design-components',
  },
  {
    id: 'form',
    title: '폼 템플릿',
    description: 'FormField · NativeField · FormSection · FormActions',
    segment: 'form',
  },
  {
    id: 'settings',
    title: '설정 템플릿',
    description: 'SettingsScreen · SettingsRow',
    segment: 'settings',
  },
  {
    id: 'menu',
    title: '메뉴',
    description: 'NativeMenu (@expo/ui/community/menu)',
    segment: 'menu',
  },
  {
    id: 'native-ui',
    title: '네이티브 UI',
    description: 'Slider · Picker · PagerView · MaskedView · BottomSheet · …',
    segment: 'native-ui',
  },
] as const;

const exampleDefinitions = [
  {
    id: 'example-profile',
    title: '예시 · 프로필 편집',
    description: 'Avatar · Form · NativePicker · DateTime',
    segment: 'examples/profile',
  },
  {
    id: 'example-notifications',
    title: '알림',
    description: 'SegmentedControl · SettingsRow · ListRow',
    segment: 'examples/notifications',
  },
  {
    id: 'example-reader',
    title: '예시 · 독서',
    description: 'Slider · EmptyState · 테마 세그먼트',
    segment: 'examples/reader',
  },
  {
    id: 'example-quick-actions',
    title: '예시 · 빠른 작업',
    description: 'NativeMenu · BottomSheetModal',
    segment: 'examples/quick-actions',
  },
  {
    id: 'example-carrot-write',
    title: '예시 · 당근 글쓰기',
    description: '사진 · Segmented · 가격 · 카테고리 · 동네',
    segment: 'examples/carrot-write',
  },
  ...getFlowExampleMenuDefinitions(),
] as const;

function mapDefinitions(
  definitions: readonly { id: string; title: string; description: string; segment: string }[],
  routePrefix: string,
): DevMenuItem[] {
  const base = routePrefix.replace(/\/$/, '');

  return definitions.map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    href: base ? `${base}/${item.segment}` : `/${item.segment}`,
  }));
}

/** @param routePrefix e.g. `` for `apps/dev`, `/dev` when mounted under production */
export function getDevDesignSystemMenuItems(routePrefix = ''): DevMenuItem[] {
  return mapDefinitions(demoDefinitions, routePrefix);
}

export function getDevExampleMenuItems(routePrefix = ''): DevMenuItem[] {
  return mapDefinitions(exampleDefinitions, routePrefix);
}

export function getDevMenuItems(routePrefix = ''): DevMenuItem[] {
  return [...getDevDesignSystemMenuItems(routePrefix), ...getDevExampleMenuItems(routePrefix)];
}

/** Production embed: `app/dev/*` */
export const embeddedDevDesignSystemMenuItems = getDevDesignSystemMenuItems('/dev');
export const embeddedDevExampleMenuItems = getDevExampleMenuItems('/dev');
export const embeddedDevMenuItems = getDevMenuItems('/dev');

/** Standalone `apps/dev` */
export const standaloneDevDesignSystemMenuItems = getDevDesignSystemMenuItems('');
export const standaloneDevExampleMenuItems = getDevExampleMenuItems('');
export const standaloneDevMenuItems = getDevMenuItems('');
