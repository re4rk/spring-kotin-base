import { Pressable, Switch, View, type ViewStyle } from 'react-native';
import { Divider, Text, useTheme } from '@base/mobile-design-system';

export type ConsentRowProps = {
  label: string;
  description?: string;
  checked: boolean;
  onCheckedChange: (next: boolean) => void;
  /** 약관 전문 등 — 라벨 영역 탭 */
  onViewDetail?: () => void;
  showSeparator?: boolean;
};

export function ConsentRow({
  label,
  description,
  checked,
  onCheckedChange,
  onViewDetail,
  showSeparator = true,
}: ConsentRowProps) {
  const theme = useTheme();

  const labelBlock = (
    <View style={{ flex: 1, paddingRight: theme.spacing.x3 }}>
      <Text variant="body" tone="primary">
        {label}
      </Text>
      {description ? (
        <Text variant="caption" tone="muted" style={{ marginTop: theme.spacing.x1 }}>
          {description}
        </Text>
      ) : null}
      {onViewDetail ? (
        <Text variant="caption" tone="interactive" style={{ marginTop: theme.spacing.x1 }}>
          내용 보기
        </Text>
      ) : null}
    </View>
  );

  return (
    <View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: theme.spacing.x4,
          paddingHorizontal: theme.spacing.x5,
          minHeight: 56,
        }}>
        {onViewDetail ? (
          <Pressable
            accessibilityRole="button"
            onPress={onViewDetail}
            style={({ pressed }) => [{ flex: 1, opacity: pressed ? 0.65 : 1 } as ViewStyle]}>
            {labelBlock}
          </Pressable>
        ) : (
          labelBlock
        )}
        <Switch
          value={checked}
          onValueChange={onCheckedChange}
          trackColor={{
            false: theme.colors.border.default,
            true: theme.colors.interactive.primary,
          }}
        />
      </View>
      {showSeparator ? <Divider insetStart="x5" /> : null}
    </View>
  );
}
