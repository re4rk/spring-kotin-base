import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
  type ScrollViewProps,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, useTheme } from '@base/mobile-design-system';

export type FormScreenProps = ScrollViewProps & {
  title?: string;
  subtitle?: string;
};

export function FormScreen({
  title,
  subtitle,
  children,
  contentContainerStyle,
  ...props
}: FormScreenProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: theme.colors.background.secondary }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={[
          {
            paddingTop: theme.spacing.x4,
            paddingBottom: insets.bottom + theme.spacing.x8,
            paddingHorizontal: theme.spacing.x6,
          },
          contentContainerStyle,
        ]}
        keyboardShouldPersistTaps="handled"
        {...props}>
        {title ? (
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
        ) : subtitle ? (
          <Text variant="body" tone="secondary" style={{ marginBottom: theme.spacing.x6 }}>
            {subtitle}
          </Text>
        ) : null}
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
