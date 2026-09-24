import type { ScrollViewProps } from 'react-native';

import type { HorizontalInset } from '../../layout/screenInsets';
import { ContentScreen } from '../patterns/ContentScreen';

export type SettingsScreenProps = ScrollViewProps & {
  title?: string;
  subtitle?: string;
  horizontalInset?: HorizontalInset;
};

export function SettingsScreen({ title = '설정', ...props }: SettingsScreenProps) {
  return <ContentScreen title={title} includeTopInset {...props} />;
}
