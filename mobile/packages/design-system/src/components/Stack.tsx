import { View, type ViewProps, type ViewStyle } from 'react-native';

import { useTheme } from '../context/DesignSystemProvider';
import type { SpacingToken } from '../tokens/spacing';

export interface StackProps extends ViewProps {
  gap?: SpacingToken;
  direction?: 'row' | 'column';
  align?: ViewStyle['alignItems'];
  justify?: ViewStyle['justifyContent'];
}

export function Stack({
  gap = 'x4',
  direction = 'column',
  align,
  justify,
  style,
  ...props
}: StackProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        {
          flexDirection: direction,
          gap: theme.spacing[gap],
          alignItems: align,
          justifyContent: justify,
        },
        style as ViewStyle,
      ]}
      {...props}
    />
  );
}
