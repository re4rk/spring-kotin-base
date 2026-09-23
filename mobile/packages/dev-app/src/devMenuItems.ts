export type DevMenuItem = {
  id: string;
  title: string;
  description: string;
  href: string;
};

const demoDefinitions = [
  {
    id: 'liquid-glass',
    title: 'Liquid Glass',
    description: 'GlassSurface · LiquidGlassScreen',
    segment: 'liquid-glass',
  },
  {
    id: 'feed',
    title: 'Infinite Scroll Feed',
    description: 'InfiniteScrollView · useInfiniteScroll',
    segment: 'feed',
  },
  {
    id: 'settings',
    title: 'Settings Template',
    description: 'SettingsScreen · SettingsRow',
    segment: 'settings',
  },
  {
    id: 'form',
    title: 'Form Template',
    description: 'FormField · FormActions',
    segment: 'form',
  },
] as const;

/** @param routePrefix e.g. `` for `apps/dev`, `/dev` when mounted under production */
export function getDevMenuItems(routePrefix = ''): DevMenuItem[] {
  const base = routePrefix.replace(/\/$/, '');

  return demoDefinitions.map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    href: base ? `${base}/${item.segment}` : `/${item.segment}`,
  }));
}

/** Default routes for standalone `@base/mobile-dev` app (root-mounted). */
export const devMenuItems = getDevMenuItems('');
