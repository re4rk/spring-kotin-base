import { StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
      <Text style={styles.body}>스택: Expo · TypeScript · Expo Router</Text>
      <Text style={styles.body}>실행: `cd mobile && npm start`</Text>
      <Text style={styles.hint}>자세한 내용은 `mobile/README.md`를 참고하세요.</Text>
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
    fontSize: 22,
    fontWeight: '700',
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
    marginBottom: 8,
  },
  hint: {
    marginTop: 12,
    fontSize: 13,
    opacity: 0.55,
    textAlign: 'center',
  },
});
