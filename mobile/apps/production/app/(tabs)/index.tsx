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
          프로덕션 Expo 앱 (`@base/mobile-app`)입니다. UI 데모는 별도 Dev 클라이언트
          (`@base/mobile-dev`)에서 실행합니다.
        </Text>
        <Text variant="caption" tone="muted">
          __DEV__: 설정 → Developer app · `npm run start:dev`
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
