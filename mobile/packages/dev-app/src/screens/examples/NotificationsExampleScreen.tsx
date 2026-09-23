import { useState } from 'react';
import { Alert } from 'react-native';
import {
  ContentScreen,
  ContentSection,
  ListRow,
  NativeSegmentedControl,
  SettingsRow,
} from '@base/mobile-ui';

const FILTERS = ['전체', '멘션', '없음'];

export function NotificationsExampleScreen() {
  const [filterIndex, setFilterIndex] = useState(0);
  const [push, setPush] = useState(true);
  const [email, setEmail] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [sound, setSound] = useState(true);

  return (
    <ContentScreen variant="settings" title="알림" subtitle="Settings + ListRow + NativeSegmentedControl">
      <ContentSection variant="settings" title="요약 필터" footer="NativeSegmentedControl · DS brand tint">
        <NativeSegmentedControl
          values={[...FILTERS]}
          selectedIndex={filterIndex}
          onSelectedIndexChange={setFilterIndex}
          style={{ margin: 12 }}
        />
      </ContentSection>

      <ContentSection variant="settings" title="채널">
        <SettingsRow
          label="푸시 알림"
          description="기기에서 바로 받기"
          switch={{ value: push, onValueChange: setPush }}
        />
        <SettingsRow
          label="이메일"
          description="주 1회 다이제스트"
          switch={{ value: email, onValueChange: setEmail }}
        />
        <SettingsRow
          label="소리"
          switch={{ value: sound, onValueChange: setSound }}
          showSeparator={false}
        />
      </ContentSection>

      <ContentSection variant="settings" title="기타">
        <SettingsRow
          label="마케팅"
          switch={{ value: marketing, onValueChange: setMarketing }}
        />
        <ListRow
          title="알림 기록"
          subtitle="최근 30일"
          onPress={() => Alert.alert('알림 기록', 'ListRow + chevron')}
        />
        <ListRow
          title="모두 읽음 처리"
          destructive
          onPress={() => Alert.alert('완료', '모든 알림을 읽음 처리했습니다.')}
          showSeparator={false}
        />
      </ContentSection>
    </ContentScreen>
  );
}
