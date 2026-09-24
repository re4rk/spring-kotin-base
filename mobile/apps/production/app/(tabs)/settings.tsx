import { useCallback, useState } from 'react';
import { Alert, Linking } from 'react-native';
import Constants from 'expo-constants';
import { useFocusEffect, useRouter } from 'expo-router';
import { DEV_HUB_PATH, isDevMenuEnabled } from '@base/mobile-dev-app';
import {
  SettingsRow,
  SettingsScreen,
  SettingsSection,
} from '@base/mobile-ui';

import { clearAuthSession, readAuthSession, type AuthSession } from '@/lib/authSession';

export default function SettingsScreenRoute() {
  const router = useRouter();
  const [pushEnabled, setPushEnabled] = useState(true);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [session, setSession] = useState<AuthSession | null>(null);

  const appVersion = Constants.expoConfig?.version ?? '1.0.0';

  useFocusEffect(
    useCallback(() => {
      let active = true;
      void readAuthSession().then((value) => {
        if (active) {
          setSession(value);
        }
      });
      return () => {
        active = false;
      };
    }, []),
  );

  const onLogout = () => {
    Alert.alert('로그아웃', '기기에 저장된 임시 세션을 삭제합니다.', [
      { text: '취소', style: 'cancel' },
      {
        text: '로그아웃',
        style: 'destructive',
        onPress: () => {
          void clearAuthSession().then(() => {
            setSession(null);
            router.push('/login');
          });
        },
      },
    ]);
  };

  return (
    <SettingsScreen subtitle="앱별 항목은 이 화면을 복사해 채우면 됩니다.">
      {isDevMenuEnabled() ? (
        <SettingsSection title="Developer">
          <SettingsRow
            label="컴포넌트 & 템플릿"
            description="디자인 · 폼 · 설정 미리보기"
            onPress={() => router.push(DEV_HUB_PATH)}
            showSeparator={false}
          />
        </SettingsSection>
      ) : null}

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
        footer={
          session
            ? '임시 세션 · @base/mobile-utils + AsyncStorage'
            : '로그인하면 이메일이 여기 표시됩니다.'
        }>
        {session ? (
          <>
            <SettingsRow label="로그인 계정" value={session.email} />
            <SettingsRow label="프로필" value="편집" onPress={() => Alert.alert('프로필', 'TODO')} />
            <SettingsRow
              label="로그아웃"
              destructive
              onPress={onLogout}
              showSeparator={false}
            />
          </>
        ) : (
          <SettingsRow
            label="로그인"
            description="임시 로그인 화면"
            onPress={() => router.push('/login')}
            showSeparator={false}
          />
        )}
      </SettingsSection>

      <SettingsSection title="정보">
        <SettingsRow
          label="문서"
          onPress={() => void Linking.openURL('https://docs.expo.dev/')}
        />
        <SettingsRow label="버전" value={appVersion} showSeparator={false} />
      </SettingsSection>
    </SettingsScreen>
  );
}
