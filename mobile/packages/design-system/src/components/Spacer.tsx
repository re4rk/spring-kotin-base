import { View, type ViewProps } from 'react-native';

import { useTheme } from '../context/DesignSystemProvider';
import type { SpacingToken } from '../tokens/spacing';

export type SpacerProps = ViewProps & {
  /** 고정 높이/너비. 없으면 `flex: 1` */
  size?: SpacingToken;
  axis?: 'vertical' | 'horizontal';
};

export function Spacer({ size, axis = 'vertical', style, ...props }: SpacerProps) {
  const theme = useTheme();

  if (size) {
    const length = theme.spacing[size];
    return (
      <View
        style={[
          axis === 'vertical' ? { height: length } : { width: length },
          style,
        ]}
        {...props}
      />
    );
  }

  return <View style={[{ flex: 1 }, style]} {...props} />;
}
