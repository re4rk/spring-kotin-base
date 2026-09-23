import { Alert, Linking } from 'react-native';

/** Must match `apps/dev` → app.json → expo.scheme */
export const DEV_APP_SCHEME = 'base-dev';

export function devAppUrl(path = '') {
  const normalized = path.replace(/^\//, '');
  return normalized ? `${DEV_APP_SCHEME}://${normalized}` : `${DEV_APP_SCHEME}://`;
}

export function isDevMenuEnabled() {
  return __DEV__;
}

export async function openDevApp(path = ''): Promise<boolean> {
  const url = devAppUrl(path);

  try {
    const supported = await Linking.canOpenURL(url);
    if (!supported) {
      Alert.alert(
        'Dev 앱',
        `@base/mobile-dev를 설치·실행하세요.\n\ncd mobile && npm run start:dev\n\n(${url})`,
      );
      return false;
    }
    await Linking.openURL(url);
    return true;
  } catch {
    Alert.alert('Dev 앱', 'Dev 클라이언트를 열 수 없습니다.');
    return false;
  }
}
