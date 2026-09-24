import type { SpacingToken } from '@base/mobile-design-system';
import type { useTheme } from '@base/mobile-design-system';

export type HorizontalInset = SpacingToken | 'none';

/** `ContentScreen` 스크롤·`Section` bleed가 공유하는 inset (px) */
export type ScreenInsets = {
  contentHorizontal: number;
  labelHorizontal: number;
  groupedBleed: number;
  groupedLabelInset: number;
};

type Theme = ReturnType<typeof useTheme>;

export function resolveScreenInsets(
  theme: Theme,
  horizontalInset: HorizontalInset = 'x6',
): ScreenInsets {
  const labelHorizontal = theme.spacing.x6;
  const groupedLabelInset = theme.spacing.x4;
  const contentHorizontal =
    horizontalInset === 'none' ? 0 : theme.spacing[horizontalInset];
  const groupedBleed = Math.max(0, contentHorizontal - groupedLabelInset);

  return {
    contentHorizontal,
    labelHorizontal,
    groupedBleed,
    groupedLabelInset,
  };
}
