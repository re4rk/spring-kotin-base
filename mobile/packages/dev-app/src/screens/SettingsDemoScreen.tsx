import { useState } from 'react';
import { Alert, Linking } from 'react-native';
import Constants from 'expo-constants';
import { SettingsRow, SettingsScreen, SettingsSection } from '@base/mobile-ui';

export function SettingsDemoScreen() {
  const [pushEnabled, setPushEnabled] = useState(true);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  const appVersion = Constants.expoConfig?.version ?? '1.0.0';

  return (
    <SettingsScreen subtitle="Settings 템플릿 미리보기 (mock 상태)">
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

      <SettingsSection title="계정">
        <SettingsRow label="프로필" value="편집" onPress={() => Alert.alert('프로필', 'TODO')} />
        <SettingsRow
          label="로그아웃"
          destructive
          onPress={() => Alert.alert('로그아웃', 'TODO')}
          showSeparator={false}
        />
      </SettingsSection>

      <SettingsSection title="정보">
        <SettingsRow label="문서" onPress={() => void Linking.openURL('https://docs.expo.dev/')} />
        <SettingsRow label="버전" value={appVersion} showSeparator={false} />
      </SettingsSection>
    </SettingsScreen>
  );
}
