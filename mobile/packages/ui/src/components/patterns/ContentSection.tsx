import { View, type ViewProps } from 'react-native';
import { Text, useTheme } from '@base/mobile-design-system';

export type ContentSectionProps = ViewProps & {
  /** @default settings — 리스트·스위치 행 묶음 */
  variant?: 'settings';
  title?: string;
  footer?: string;
};

/** SettingsRow · ListRow용 흰 그룹(hairline, lg radius). 폼 필드는 `FormSection`. */
export function ContentSection({
  title,
  footer,
  children,
  style,
  ...props
}: ContentSectionProps) {
  const theme = useTheme();

  const contentInset = theme.spacing.x4;
  const bleedOut = theme.spacing.x6 - contentInset;

  return (
    <View
      style={[
        {
          marginBottom: theme.spacing.x5,
          marginHorizontal: bleedOut > 0 ? -bleedOut : 0,
        },
        style,
      ]}
      {...props}>
      {title ? (
        <Text
          variant="caption"
          tone="muted"
          style={{
            marginBottom: theme.spacing.x2,
            paddingHorizontal: contentInset,
            fontWeight: '600',
          }}>
          {title}
        </Text>
      ) : null}
      <View
        style={{
          backgroundColor: theme.colors.surface.default,
          borderRadius: theme.radius.lg,
          borderWidth: 1,
          borderColor: theme.colors.border.muted,
          overflow: 'hidden',
        }}>
        {children}
      </View>
      {footer ? (
        <Text
          variant="caption"
          tone="muted"
          style={{
            marginTop: theme.spacing.x2,
            paddingHorizontal: contentInset,
          }}>
          {footer}
        </Text>
      ) : null}
    </View>
  );
}
