import { Stack, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { Text } from '@base/mobile-design-system';

import { getFlowExampleEntry, isFlowExampleSlug } from './flowExampleRegistry';

export function FlowExampleRoute() {
  const params = useLocalSearchParams<{ flow: string | string[] }>();
  const raw = params.flow;
  const slug = typeof raw === 'string' ? raw : Array.isArray(raw) ? raw[0] : '';

  if (!isFlowExampleSlug(slug)) {
    return (
      <View style={{ flex: 1, padding: 24, justifyContent: 'center' }}>
        <Text variant="body" tone="secondary">
          예시를 찾을 수 없습니다: {slug || '(empty)'}
        </Text>
      </View>
    );
  }

  const { Screen, stackTitle } = getFlowExampleEntry(slug);

  return (
    <>
      <Stack.Screen options={{ title: stackTitle }} />
      <Screen />
    </>
  );
}
