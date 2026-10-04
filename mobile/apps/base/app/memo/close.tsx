import { useCallback } from 'react';
import { View } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';

/** Close 탭이 포커스될 때만 홈으로 돌아간다. 웹 네이티브 탭은 화면을 미리 마운트한다. */
export default function MemoCloseRoute() {
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      if (router.canDismiss()) {
        router.dismiss();
        return;
      }
      router.replace('/');
    }, [router]),
  );

  return <View style={{ flex: 1 }} />;
}
