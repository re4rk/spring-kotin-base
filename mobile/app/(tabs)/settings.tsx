import { useState } from 'react';
import { Alert, Linking } from 'react-native';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import {
  SettingsRow,
  SettingsScreen,
  SettingsSection,
} from '@base/mobile-ui';

export default function SettingsScreenRoute() {
  const router = useRouter();
  const [pushEnabled, setPushEnabled] = useState(true);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  const appVersion = Constants.expoConfig?.version ?? '1.0.0';

  return (
    <SettingsScreen subtitle="앱별 항목은 이 화면을 복사해 채우면 됩니다.">
      <SettingsSection title="템플릿">
        <SettingsRow
          label="샘플 폼"
          description="FormScreen · FormField 데모"
          onPress={() => router.push('/form')}
          showSeparator={false}
        />
      </SettingsSection>

      <SettingsSection title="일반">
        <SettingsRow
          label="알림"
          description="푸시 및 인앱 알림"
          switch={{ value: pushEnabled, onValueChange: setPushEnabled }}
        />
        <SettingsRow
          label="사용 데이터 분석"
          switch={{ value: analyticsEnabled, onValueChange: setAnalyticsEnabled }}
          showSeparator={false}
        />
      </SettingsSection>

      <SettingsSection
        title="계정"
        footer="로그인 연동은 `@base/api` 붙인 뒤 navigation row를 연결하세요.">
        <SettingsRow label="프로필" value="편집" onPress={() => Alert.alert('프로필', 'TODO')} />
        <SettingsRow
          label="로그아웃"
          destructive
          onPress={() => Alert.alert('로그아웃', 'TODO')}
          showSeparator={false}
        />
      </SettingsSection>

      <SettingsSection title="정보">
        <SettingsRow
          label="문서"
          onPress={() => void Linking.openURL('https://docs.expo.dev/')}
        />
        <SettingsRow label="버전" value={appVersion} />
        <SettingsRow
          label="Liquid Glass"
          value="mobile-ui"
          onPress={() =>
            Alert.alert('스택', 'Expo · NativeTabs · @base/mobile-design-system · @base/mobile-ui')
          }
          showSeparator={false}
        />
      </SettingsSection>
    </SettingsScreen>
  );
}
