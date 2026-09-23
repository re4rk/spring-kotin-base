import type { ViewProps } from 'react-native';

import { ContentSection } from '../patterns/ContentSection';

export type SettingsSectionProps = ViewProps & {
  title?: string;
  footer?: string;
};

export function SettingsSection(props: SettingsSectionProps) {
  return <ContentSection variant="settings" {...props} />;
}
