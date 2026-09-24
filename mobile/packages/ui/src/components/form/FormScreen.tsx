import type { ScrollViewProps } from 'react-native';

import { ContentScreen } from '../patterns/ContentScreen';

export type FormScreenProps = ScrollViewProps & {
  title?: string;
  subtitle?: string;
};

export function FormScreen(props: FormScreenProps) {
  return <ContentScreen keyboardAvoiding includeTopInset={false} {...props} />;
}
