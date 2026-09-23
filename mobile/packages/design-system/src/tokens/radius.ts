/** 국내 앱 카드·CTA — 16~20px대 radius 비중 큼 */
export const radius = {
  none: 0,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 20,
  '2xl': 24,
  full: 9999,
} as const;

export type RadiusToken = keyof typeof radius;
