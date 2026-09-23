import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Stack, Text, useTheme } from '@base/mobile-design-system';

export default function HomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.root,
        {
          backgroundColor: theme.colors.background.primary,
          paddingTop: insets.top + theme.spacing.x8,
          paddingHorizontal: theme.spacing.x6,
        },
      ]}>
      <Stack gap="x3">
        <Text variant="display" tone="primary">
          base
        </Text>
        <Text variant="body" tone="secondary">
          프로덕션 Expo 앱 (`@base/mobile-app`)입니다.
        </Text>
        <Text variant="caption" tone="muted">
          __DEV__: 설정 → 컴포넌트 · 템플릿
        </Text>
      </Stack>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
