import type { ScrollViewProps } from 'react-native';

import type { HorizontalInset } from '../../layout/screenInsets';
import { ContentScreen } from '../patterns/ContentScreen';

export type SettingsScreenProps = ScrollViewProps & {
  title?: string;
  subtitle?: string;
  horizontalInset?: HorizontalInset;
  includeTopInset?: boolean;
};

export function SettingsScreen({
  title = '설정',
  includeTopInset = true,
  ...props
}: SettingsScreenProps) {
  return <ContentScreen title={title} includeTopInset={includeTopInset} {...props} />;
}
