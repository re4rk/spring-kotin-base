import { View, type ViewProps } from 'react-native';
import { Text, useTheme } from '@base/mobile-design-system';

import { useScreenInsets } from '../../layout/ScreenInsetsContext';

export type SectionAppearance = 'plain' | 'grouped';

export type SectionProps = ViewProps & {
  title?: string;
  footer?: string;
  /** @default grouped */
  appearance?: SectionAppearance;
};

export function Section({
  title,
  footer,
  appearance = 'grouped',
  children,
  style,
  ...props
}: SectionProps) {
  const theme = useTheme();
  const insets = useScreenInsets();

  const plainLabelPad =
    insets.contentHorizontal > 0 ? insets.contentHorizontal : insets.labelHorizontal;

  if (appearance === 'plain') {
    return (
      <View style={[{ marginBottom: theme.spacing.x6 }, style]} {...props}>
        {title ? (
          <Text
            variant="caption"
            tone="muted"
            style={{
              marginBottom: theme.spacing.x3,
              paddingHorizontal: plainLabelPad,
              fontWeight: '600',
            }}>
            {title}
          </Text>
        ) : null}
        {children}
        {footer ? (
          <Text
            variant="caption"
            tone="muted"
            style={{ marginTop: theme.spacing.x2, paddingHorizontal: plainLabelPad }}>
            {footer}
          </Text>
        ) : null}
      </View>
    );
  }

  return (
    <View
      style={[
        {
          marginBottom: theme.spacing.x5,
          marginHorizontal: insets.groupedBleed > 0 ? -insets.groupedBleed : 0,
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
            paddingHorizontal: insets.groupedLabelInset,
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
            paddingHorizontal: insets.groupedLabelInset,
          }}>
          {footer}
        </Text>
      ) : null}
    </View>
  );
}
