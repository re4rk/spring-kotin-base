import type { ScrollViewProps } from 'react-native';

import { ContentScreen } from '../patterns/ContentScreen';

export type SettingsScreenProps = ScrollViewProps & {
  title?: string;
  subtitle?: string;
};

export function SettingsScreen({ title = '설정', ...props }: SettingsScreenProps) {
  return <ContentScreen variant="settings" title={title} includeTopInset {...props} />;
}
