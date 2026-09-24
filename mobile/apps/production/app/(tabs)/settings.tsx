import { Alert, Linking } from 'react-native';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import { useAuth, useSettings, type ThemePreference } from '@base/mobile-store';
import { DEV_HUB_PATH, isDevMenuEnabled } from '@base/mobile-dev-app';
import {
  SettingsRow,
  SettingsScreen,
  SettingsSection,
} from '@base/mobile-ui';

const THEME_LABELS: Record<ThemePreference, string> = {
  system: '시스템',
  light: '라이트',
  dark: '다크',
};

const THEME_CYCLE: ThemePreference[] = ['system', 'light', 'dark'];

function nextTheme(current: ThemePreference): ThemePreference {
  const index = THEME_CYCLE.indexOf(current);
  return THEME_CYCLE[(index + 1) % THEME_CYCLE.length] ?? 'system';
}

export default function SettingsScreenRoute() {
  const router = useRouter();
  const { session, signOut } = useAuth();
  const {
    themePreference,
    locale,
    pushEnabled,
    analyticsEnabled,
    setThemePreference,
    setLocale,
    setPushEnabled,
    setAnalyticsEnabled,
  } = useSettings();

  const appVersion = Constants.expoConfig?.version ?? '1.0.0';

  const onLogout = () => {
    Alert.alert('로그아웃', '기기에 저장된 임시 세션을 삭제합니다.', [
      { text: '취소', style: 'cancel' },
      {
        text: '로그아웃',
        style: 'destructive',
        onPress: () => {
          void signOut().then(() => router.push('/login'));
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

      <SettingsSection title="일반" footer="@base/mobile-store · Zustand persist">
        <SettingsRow
          label="화면 테마"
          value={THEME_LABELS[themePreference]}
          onPress={() => setThemePreference(nextTheme(themePreference))}
        />
        <SettingsRow
          label="언어"
          value={locale === 'ko' ? '한국어' : 'English'}
          onPress={() => setLocale(locale === 'ko' ? 'en' : 'ko')}
        />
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
            ? '임시 세션 · @base/mobile-store'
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
