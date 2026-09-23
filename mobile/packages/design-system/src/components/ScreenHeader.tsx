import { View, type ViewProps } from 'react-native';

import { useTheme } from '../context/DesignSystemProvider';
import { Text } from './Text';

export type ScreenHeaderProps = ViewProps & {
  title: string;
  subtitle?: string;
  /** display(기본) · headline — 국내 앱 큰 제목 */
  size?: 'display' | 'headline';
};

export function ScreenHeader({
  title,
  subtitle,
  size = 'display',
  style,
  ...props
}: ScreenHeaderProps) {
  const theme = useTheme();

  return (
    <View style={[{ marginBottom: theme.spacing.x5 }, style]} {...props}>
      <Text variant={size} tone="primary">
        {title}
      </Text>
      {subtitle ? (
        <Text variant="body" tone="secondary" style={{ marginTop: theme.spacing.x2 }}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}
