import type { ViewProps } from 'react-native';

import { Section, type SectionAppearance, type SectionProps } from '../patterns/Section';

export type SettingsSectionProps = ViewProps & {
  title?: string;
  footer?: string;
  appearance?: SectionAppearance;
};

export function SettingsSection({
  appearance = 'grouped',
  ...props
}: SettingsSectionProps) {
  return <Section appearance={appearance} {...(props as SectionProps)} />;
}
