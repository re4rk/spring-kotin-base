import type { ViewProps } from 'react-native';

import { Section, type SectionProps } from '../patterns/Section';

export type FormSectionProps = ViewProps & {
  title?: string;
  footer?: string;
};

/** `Section appearance="plain"` — 폼 필드 나열 */
export function FormSection(props: FormSectionProps) {
  return <Section appearance="plain" {...(props as SectionProps)} />;
}
