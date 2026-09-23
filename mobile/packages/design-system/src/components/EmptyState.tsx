import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';

import { useTheme } from '../context/DesignSystemProvider';
import { Button } from './Button';
import { Text } from './Text';
import { VStack } from './VStack';

export type EmptyStateProps = ViewProps & {
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  /** 아이콘·일러스트 슬롯 */
  media?: ReactNode;
};

export function EmptyState({
  title,
  message,
  actionLabel,
  onAction,
  media,
  style,
  ...props
}: EmptyStateProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        {
          alignItems: 'center',
          paddingVertical: theme.spacing.x8,
          paddingHorizontal: theme.spacing.x6,
        },
        style,
      ]}
      {...props}>
      <VStack gap="x4" align="center">
        {media}
        <Text variant="title" tone="primary" style={{ textAlign: 'center' }}>
          {title}
        </Text>
        {message ? (
          <Text variant="body" tone="secondary" style={{ textAlign: 'center' }}>
            {message}
          </Text>
        ) : null}
        {actionLabel && onAction ? (
          <Button label={actionLabel} variant="secondary" onPress={onAction} />
        ) : null}
      </VStack>
    </View>
  );
}
