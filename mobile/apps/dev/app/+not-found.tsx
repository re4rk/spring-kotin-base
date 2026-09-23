import { Link, Stack } from 'expo-router';
import { Text, useTheme } from '@base/mobile-design-system';
import { StyleSheet, View } from 'react-native';

export default function NotFoundScreen() {
  const theme = useTheme();

  return (
    <>
      <Stack.Screen options={{ title: 'Not found' }} />
      <View style={[styles.container, { padding: theme.spacing.x6 }]}>
        <Text variant="title">화면을 찾을 수 없습니다.</Text>
        <Link href="/">
          <Text variant="body" tone="interactive">
            Dev 허브로
          </Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 16,
  },
});
