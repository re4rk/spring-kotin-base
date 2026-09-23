import { View, type ViewProps } from 'react-native';

import { useTheme } from '../context/DesignSystemProvider';
import type { SpacingToken } from '../tokens/spacing';

export type DividerProps = ViewProps & {
  /** List row 등에서 leading 정렬 유지 */
  insetStart?: SpacingToken;
  vertical?: boolean;
};

export function Divider({ insetStart, vertical = false, style, ...props }: DividerProps) {
  const theme = useTheme();

  if (vertical) {
    return (
      <View
        style={[
          {
            width: 1,
            alignSelf: 'stretch',
            backgroundColor: theme.colors.border.muted,
          },
          style,
        ]}
        {...props}
      />
    );
  }

  return (
    <View
      style={[
        {
          height: 1,
          backgroundColor: theme.colors.border.muted,
          marginLeft: insetStart ? theme.spacing[insetStart] : 0,
        },
        style,
      ]}
      {...props}
    />
  );
}
