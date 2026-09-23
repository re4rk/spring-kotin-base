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

/** @param routePrefix e.g. `` for `apps/dev`, `/dev` when mounted under another host app */
export function getDevMenuItems(routePrefix = ''): DevMenuItem[] {
  const base = routePrefix.replace(/\/$/, '');

  return demoDefinitions.map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    href: base ? `${base}/${item.segment}` : `/${item.segment}`,
  }));
}

/** Production embed: `app/dev/*` */
export const embeddedDevMenuItems = getDevMenuItems('/dev');

/** Standalone `apps/dev` (optional) */
export const standaloneDevMenuItems = getDevMenuItems('');
