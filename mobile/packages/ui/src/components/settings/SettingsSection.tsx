import { View, type ViewProps } from 'react-native';
import { Surface, Text, useTheme } from '@base/mobile-design-system';

export type SettingsSectionProps = ViewProps & {
  title?: string;
  footer?: string;
};

export function SettingsSection({ title, footer, children, style, ...props }: SettingsSectionProps) {
  const theme = useTheme();

  return (
    <View style={[{ marginBottom: theme.spacing.x6 }, style]} {...props}>
      {title ? (
        <Text
          variant="caption"
          tone="secondary"
          style={{
            marginBottom: theme.spacing.x2,
            marginHorizontal: theme.spacing.x2,
            textTransform: 'uppercase',
          }}>
          {title}
        </Text>
      ) : null}
      <Surface variant="elevated" radius="xl" padding="none">
        {children}
      </Surface>
      {footer ? (
        <Text
          variant="caption"
          tone="muted"
          style={{
            marginTop: theme.spacing.x2,
            marginHorizontal: theme.spacing.x2,
          }}>
          {footer}
        </Text>
      ) : null}
    </View>
  );
}
