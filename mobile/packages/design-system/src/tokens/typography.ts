import type { TextStyle } from 'react-native';

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export const fontSize = {
  caption: 12,
  label: 14,
  body: 16,
  title: 20,
  headline: 24,
  display: 28,
} as const;

export const lineHeight = {
  caption: 16,
  label: 20,
  body: 22,
  title: 26,
  headline: 30,
  display: 34,
} as const;

export type TextVariant = 'display' | 'headline' | 'title' | 'body' | 'label' | 'caption';

export const textVariants: Record<TextVariant, TextStyle> = {
  display: {
    fontSize: fontSize.display,
    lineHeight: lineHeight.display,
    fontWeight: fontWeight.bold,
  },
  headline: {
    fontSize: fontSize.headline,
    lineHeight: lineHeight.headline,
    fontWeight: fontWeight.bold,
  },
  title: {
    fontSize: fontSize.title,
    lineHeight: lineHeight.title,
    fontWeight: fontWeight.semibold,
  },
  body: {
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
    fontWeight: fontWeight.regular,
  },
  label: {
    fontSize: fontSize.label,
    lineHeight: lineHeight.label,
    fontWeight: fontWeight.medium,
  },
  caption: {
    fontSize: fontSize.caption,
    lineHeight: lineHeight.caption,
    fontWeight: fontWeight.regular,
  },
};
