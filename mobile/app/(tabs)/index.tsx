import { StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>base</Text>
      <Text style={styles.subtitle}>Expo mobile scaffold</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
      <Text style={styles.body}>
        이 앱은 모노레포의 `mobile/` 패키지입니다. `frontend/`(Vite)·`backend/`(Spring)와 같은
        레벨에 있습니다.
      </Text>
      <Text style={styles.placeholder}>API 연동 예정 — `@base/api` 공유는 다음 단계에서 진행합니다.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    opacity: 0.7,
  },
  separator: {
    marginVertical: 24,
    height: 1,
    width: '80%',
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    opacity: 0.85,
  },
  placeholder: {
    marginTop: 20,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    opacity: 0.55,
  },
});
