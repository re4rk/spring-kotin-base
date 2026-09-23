import { Pressable, Switch, View, type ViewStyle } from 'react-native';
import { Text, useTheme } from '@base/mobile-design-system';

export type SettingsRowProps = {
  label: string;
  description?: string;
  /** Trailing label (navigation / static rows). */
  value?: string;
  onPress?: () => void;
  switch?: {
    value: boolean;
    onValueChange: (next: boolean) => void;
  };
  destructive?: boolean;
  /** Show divider below the row (default: true). */
  showSeparator?: boolean;
};

export function SettingsRow({
  label,
  description,
  value,
  onPress,
  switch: switchProp,
  destructive = false,
  showSeparator = true,
}: SettingsRowProps) {
  const theme = useTheme();
  const interactive = Boolean(onPress && !switchProp);
  const labelTone = destructive ? 'interactive' : 'primary';
  const labelColor = destructive ? theme.colors.status.error : undefined;

  const rowContent = (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: theme.spacing.x4,
        paddingHorizontal: theme.spacing.x5,
        minHeight: 48,
      }}>
      <View style={{ flex: 1, paddingRight: theme.spacing.x3 }}>
        <Text
          variant="body"
          tone={destructive ? 'primary' : labelTone}
          style={destructive ? { color: labelColor } : undefined}>
          {label}
        </Text>
        {description ? (
          <Text variant="caption" tone="muted" style={{ marginTop: theme.spacing.x1 }}>
            {description}
          </Text>
        ) : null}
      </View>
      {switchProp ? (
        <Switch
          value={switchProp.value}
          onValueChange={switchProp.onValueChange}
          trackColor={{
            false: theme.colors.border.default,
            true: theme.colors.interactive.primary,
          }}
        />
      ) : value ? (
        <Text variant="body" tone="muted" style={{ flexShrink: 1, textAlign: 'right' }}>
          {value}
        </Text>
      ) : interactive ? (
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
          {rowContent}
        </Pressable>
      ) : (
        rowContent
      )}
      {showSeparator ? (
        <View
          style={{
            height: 1,
            backgroundColor: theme.colors.border.muted,
            marginLeft: theme.spacing.x5,
          }}
        />
      ) : null}
    </View>
  );
}
