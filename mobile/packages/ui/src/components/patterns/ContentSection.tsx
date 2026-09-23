import { View, type ViewProps } from 'react-native';
import { Surface, Text, useTheme } from '@base/mobile-design-system';

export type ContentSectionVariant = 'form' | 'settings';

export type ContentSectionProps = ViewProps & {
  variant?: ContentSectionVariant;
  title?: string;
  footer?: string;
};

/** FormSection / SettingsSection 공통 — grouped surface + title/footer */
export function ContentSection({
  variant = 'form',
  title,
  footer,
  children,
  style,
  ...props
}: ContentSectionProps) {
  const theme = useTheme();
  const isSettings = variant === 'settings';

  return (
    <View style={[{ marginBottom: theme.spacing.x6 }, style]} {...props}>
      {title ? (
        <Text
          variant={isSettings ? 'caption' : 'label'}
          tone="secondary"
          style={{
            marginBottom: isSettings ? theme.spacing.x2 : theme.spacing.x3,
            marginHorizontal: isSettings ? theme.spacing.x2 : theme.spacing.x1,
            ...(isSettings ? { textTransform: 'uppercase' as const } : null),
          }}>
          {title}
        </Text>
      ) : null}
      <Surface
        variant={isSettings ? 'elevated' : 'default'}
        radius="xl"
        padding={isSettings ? 'none' : 'x5'}>
        {children}
      </Surface>
      {footer ? (
        <Text
          variant="caption"
          tone="muted"
          style={{
            marginTop: theme.spacing.x2,
            marginHorizontal: isSettings ? theme.spacing.x2 : theme.spacing.x1,
          }}>
          {footer}
        </Text>
      ) : null}
    </View>
  );
}
