import type { ReactNode } from 'react';
import { Pressable, View, type ViewStyle } from 'react-native';
import { Divider, Text, useTheme } from '@base/mobile-design-system';

export type ListRowProps = {
  title: string;
  subtitle?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  value?: string;
  onPress?: () => void;
  destructive?: boolean;
  showChevron?: boolean;
  showSeparator?: boolean;
};

/** 설정·목록 공통 행 — SettingsRow보다 범용 */
export function ListRow({
  title,
  subtitle,
  leading,
  trailing,
  value,
  onPress,
  destructive = false,
  showChevron,
  showSeparator = true,
}: ListRowProps) {
  const theme = useTheme();
  const interactive = Boolean(onPress);
  const chevron = showChevron ?? (interactive && !trailing && !value);

  const titleColor = destructive ? theme.colors.status.error : undefined;

  const row = (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: theme.spacing.x4,
        paddingHorizontal: theme.spacing.x5,
        minHeight: 48,
        gap: theme.spacing.x3,
      }}>
      {leading}
      <View style={{ flex: 1 }}>
        <Text
          variant="body"
          tone="primary"
          style={titleColor ? { color: titleColor } : undefined}>
          {title}
        </Text>
        {subtitle ? (
          <Text variant="caption" tone="muted" style={{ marginTop: theme.spacing.x1 }}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {trailing}
      {value ? (
        <Text variant="body" tone="muted" style={{ flexShrink: 1, textAlign: 'right' }}>
          {value}
        </Text>
      ) : null}
      {chevron ? (
        <Text variant="title" tone="muted" style={{ marginTop: -2 }}>
          ›
        </Text>
      ) : null}
    </View>
  );

  return (
    <View>
      {interactive ? (
        <Pressable
          accessibilityRole="button"
          onPress={onPress}
          style={({ pressed }) => [{ opacity: pressed ? 0.65 : 1 } as ViewStyle]}>
          {row}
        </Pressable>
      ) : (
        row
      )}
      {showSeparator ? <Divider insetStart="x5" /> : null}
    </View>
  );
}
