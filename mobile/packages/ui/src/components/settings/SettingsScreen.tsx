import { ScrollView, View, type ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, useTheme } from '@base/mobile-design-system';

export type SettingsScreenProps = ScrollViewProps & {
  title?: string;
  subtitle?: string;
};

export function SettingsScreen({
  title = '설정',
  subtitle,
  children,
  contentContainerStyle,
  ...props
}: SettingsScreenProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.colors.background.secondary }}
      contentContainerStyle={[
        {
          paddingTop: insets.top + theme.spacing.x4,
          paddingBottom: insets.bottom + theme.spacing.x8,
          paddingHorizontal: theme.spacing.x6,
        },
        contentContainerStyle,
      ]}
      keyboardShouldPersistTaps="handled"
      {...props}>
      <View style={{ marginBottom: theme.spacing.x6 }}>
        <Text variant="display" tone="primary">
          {title}
        </Text>
        {subtitle ? (
          <Text variant="body" tone="secondary" style={{ marginTop: theme.spacing.x2 }}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {children}
    </ScrollView>
  );
}
