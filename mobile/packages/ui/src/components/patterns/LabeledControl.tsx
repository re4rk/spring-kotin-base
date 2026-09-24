import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';
import { Text, useTheme } from '@base/mobile-design-system';

export type LabeledControlProps = ViewProps & {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
};

/** 라벨 + 힌트/에러 + 슬롯 — TextInput·NativePicker 등 공통 */
export function LabeledControl({
  label,
  hint,
  error,
  required = false,
  children,
  style,
  ...props
}: LabeledControlProps) {
  const theme = useTheme();
  const hasError = Boolean(error);

  return (
    <View style={[{ marginBottom: theme.spacing.x4 }, style]} {...props}>
      <Text variant="label" tone="primary" style={{ marginBottom: theme.spacing.x2 }}>
        {label}
        {required ? (
          <Text variant="label" tone="interactive">
            {' '}
            *
          </Text>
        ) : null}
      </Text>
      {children}
      {hasError ? (
        <Text
          variant="caption"
          tone="primary"
          style={{ color: theme.colors.status.error, marginTop: theme.spacing.x2 }}>
          {error}
        </Text>
      ) : hint ? (
        <Text variant="caption" tone="muted" style={{ marginTop: theme.spacing.x2 }}>
          {hint}
        </Text>
      ) : null}
    </View>
  );
}
