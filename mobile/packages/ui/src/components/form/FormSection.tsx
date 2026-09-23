import { View, type ViewProps } from 'react-native';
import { Surface, Text, useTheme } from '@base/mobile-design-system';

export type FormSectionProps = ViewProps & {
  title?: string;
  footer?: string;
};

export function FormSection({ title, footer, children, style, ...props }: FormSectionProps) {
  const theme = useTheme();

  return (
    <View style={[{ marginBottom: theme.spacing.x6 }, style]} {...props}>
      {title ? (
        <Text
          variant="label"
          tone="secondary"
          style={{ marginBottom: theme.spacing.x3, marginHorizontal: theme.spacing.x1 }}>
          {title}
        </Text>
      ) : null}
      <Surface variant="default" radius="xl" padding="x5">
        {children}
      </Surface>
      {footer ? (
        <Text
          variant="caption"
          tone="muted"
          style={{ marginTop: theme.spacing.x2, marginHorizontal: theme.spacing.x1 }}>
          {footer}
        </Text>
      ) : null}
    </View>
  );
}
