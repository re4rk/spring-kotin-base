import { Link, Stack } from 'expo-router';
import { Text, View } from 'react-native';

import { MEMO_ROUTES } from '@/features/memo';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Not found' }} />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <Text>화면을 찾을 수 없습니다.</Text>
        <Link href={MEMO_ROUTES.archive}>Archive</Link>
      </View>
    </>
  );
}
