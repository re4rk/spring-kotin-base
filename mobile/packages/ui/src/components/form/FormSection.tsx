import type { ViewProps } from 'react-native';

import { ContentSection } from '../patterns/ContentSection';

export type FormSectionProps = ViewProps & {
  title?: string;
  footer?: string;
};

export function FormSection(props: FormSectionProps) {
  return <ContentSection variant="form" {...props} />;
}
