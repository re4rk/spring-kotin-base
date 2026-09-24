import { View } from 'react-native';
import { Button, Text, useTheme, VStack } from '@base/mobile-design-system';

export function SplashExampleScreen() {
  const theme = useTheme();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.colors.background.secondary,
        justifyContent: 'center',
        paddingHorizontal: theme.spacing.x6,
      }}>
      <VStack gap="x6" align="center">
        <Text variant="display" tone="primary">
          base
        </Text>
        <Text variant="body" tone="secondary" style={{ textAlign: 'center' }}>
          국내형 DS · 네이티브 UI 데모
        </Text>
        <Button label="시작하기" onPress={() => undefined} />
      </VStack>
    </View>
  );
}
