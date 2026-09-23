import type { TextStyle } from 'react-native';

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

/** 국내 앱에서 흔한 스케일 (16pt 본문 · 13pt 보조 · 굵은 화면 제목) */
export const fontSize = {
  caption: 13,
  label: 15,
  body: 16,
  title: 18,
  headline: 22,
  display: 26,
} as const;

export const lineHeight = {
  caption: 18,
  label: 22,
  body: 24,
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
    letterSpacing: -0.4,
  },
  headline: {
    fontSize: fontSize.headline,
    lineHeight: lineHeight.headline,
    fontWeight: fontWeight.bold,
    letterSpacing: -0.3,
  },
  title: {
    fontSize: fontSize.title,
    lineHeight: lineHeight.title,
    fontWeight: fontWeight.semibold,
    letterSpacing: -0.2,
  },
  body: {
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
    fontWeight: fontWeight.regular,
  },
  label: {
    fontSize: fontSize.label,
    lineHeight: lineHeight.label,
    fontWeight: fontWeight.semibold,
  },
  caption: {
    fontSize: fontSize.caption,
    lineHeight: lineHeight.caption,
    fontWeight: fontWeight.regular,
  },
};
