import { TextInput, View, type TextInputProps } from 'react-native';
import { Text, useTheme } from '@base/mobile-design-system';

export type FormFieldProps = TextInputProps & {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
};

export function FormField({
  label,
  hint,
  error,
  required = false,
  style,
  multiline,
  ...inputProps
}: FormFieldProps) {
  const theme = useTheme();
  const hasError = Boolean(error);

  return (
    <View style={{ marginBottom: theme.spacing.x5 }}>
      <Text variant="label" tone="primary" style={{ marginBottom: theme.spacing.x2 }}>
        {label}
        {required ? (
          <Text variant="label" tone="interactive">
            {' '}
            *
          </Text>
        ) : null}
      </Text>
      <TextInput
        multiline={multiline}
        placeholderTextColor={theme.colors.text.muted}
        style={[
          theme.typography.variants.body,
          {
            color: theme.colors.text.primary,
            backgroundColor: theme.colors.background.primary,
            borderWidth: 1,
            borderColor: hasError ? theme.colors.status.error : theme.colors.border.default,
            borderRadius: theme.radius.md,
            paddingHorizontal: theme.spacing.x4,
            paddingVertical: multiline ? theme.spacing.x4 : theme.spacing.x3,
            minHeight: multiline ? 120 : undefined,
            textAlignVertical: multiline ? 'top' : 'auto',
          },
          style,
        ]}
        {...inputProps}
      />
      {error ? (
        <Text variant="caption" tone="primary" style={{ color: theme.colors.status.error, marginTop: theme.spacing.x2 }}>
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
