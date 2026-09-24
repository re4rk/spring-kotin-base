import { View, type ViewProps } from 'react-native';
import { Text, useTheme } from '@base/mobile-design-system';

export type FormSectionProps = ViewProps & {
  title?: string;
  footer?: string;
};

/** 폼 필드 묶음 — 제목·푸터만, 흰 박스 없이 나열 */
export function FormSection({ title, footer, children, style, ...props }: FormSectionProps) {
  const theme = useTheme();

  return (
    <View style={[{ marginBottom: theme.spacing.x6 }, style]} {...props}>
      {title ? (
        <Text
          variant="caption"
          tone="muted"
          style={{
            marginBottom: theme.spacing.x3,
            fontWeight: '600',
          }}>
          {title}
        </Text>
      ) : null}
      {children}
      {footer ? (
        <Text variant="caption" tone="muted" style={{ marginTop: theme.spacing.x2 }}>
          {footer}
        </Text>
      ) : null}
    </View>
  );
}
