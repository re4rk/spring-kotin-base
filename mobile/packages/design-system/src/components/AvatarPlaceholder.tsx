import { View, type ViewProps } from 'react-native';

import { useTheme } from '../context/DesignSystemProvider';
import { Text } from './Text';

export type AvatarPlaceholderProps = ViewProps & {
  size?: number;
  initials: string;
};

export function AvatarPlaceholder({ size = 64, initials, style, ...props }: AvatarPlaceholderProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: theme.scheme === 'light' ? '#E8F3FF' : theme.colors.interactive.secondary,
          alignItems: 'center',
          justifyContent: 'center',
        },
        style,
      ]}
      {...props}>
      <Text variant="title" tone="interactive">
        {initials.slice(0, 2).toUpperCase()}
      </Text>
    </View>
  );
}
