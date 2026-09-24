import { useState } from 'react';
import { Alert } from 'react-native';
import { ContentScreen, ContentSection, ListRow, SettingsRow } from '@base/mobile-ui';

export function SettingsFlowExampleScreen() {
  const [push, setPush] = useState(true);
  const [dark, setDark] = useState(false);
  const [marketing, setMarketing] = useState(false);

  return (
    <ContentScreen variant="settings" title="설정" subtitle="앱 설정 · 계정 (예시 화면)">
      <ContentSection variant="settings" title="알림">
        <SettingsRow label="푸시 알림" switch={{ value: push, onValueChange: setPush }} />
        <SettingsRow
          label="마케팅 알림"
          switch={{ value: marketing, onValueChange: setMarketing }}
          showSeparator={false}
        />
      </ContentSection>
      <ContentSection variant="settings" title="표시">
        <SettingsRow
          label="다크 모드 (데모)"
          switch={{ value: dark, onValueChange: setDark }}
          showSeparator={false}
        />
      </ContentSection>
      <ContentSection variant="settings" title="계정">
        <ListRow title="로그아웃" onPress={() => Alert.alert('로그아웃')} />
        <ListRow
          title="회원 탈퇴"
          destructive
          onPress={() => Alert.alert('탈퇴', '데모에서는 실행되지 않습니다.')}
          showSeparator={false}
        />
      </ContentSection>
    </ContentScreen>
  );
}
