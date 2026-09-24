import { TextInput, type TextInputProps } from 'react-native';
import { useTheme } from '@base/mobile-design-system';

import { LabeledControl } from '../patterns/LabeledControl';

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
    <LabeledControl label={label} hint={hint} error={error} required={required}>
      <TextInput
        multiline={multiline}
        placeholderTextColor={theme.colors.text.muted}
        style={[
          theme.typography.variants.body,
          {
            color: theme.colors.text.primary,
            backgroundColor: theme.colors.background.secondary,
            borderWidth: 1,
            borderColor: hasError ? theme.colors.status.error : theme.colors.border.muted,
            borderRadius: theme.radius.md,
            paddingHorizontal: theme.spacing.x4,
            paddingVertical: multiline ? theme.spacing.x4 : theme.spacing.x3,
            minHeight: multiline ? 120 : 48,
            textAlignVertical: multiline ? 'top' : 'center',
          },
          style,
        ]}
        {...inputProps}
      />
    </LabeledControl>
  );
}
