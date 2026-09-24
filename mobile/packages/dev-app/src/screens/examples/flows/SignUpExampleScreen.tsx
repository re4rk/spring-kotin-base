import { useState } from 'react';
import { Alert } from 'react-native';
import {
  ContentSection,
  FormActions,
  FormField,
  FormScreen,
  FormSection,
  SettingsRow,
} from '@base/mobile-ui';

export function SignUpExampleScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [terms, setTerms] = useState(false);
  const [marketing, setMarketing] = useState(false);

  return (
    <FormScreen title="회원가입" subtitle="필수 항목을 입력하고 약관에 동의해 주세요">
      <FormSection title="정보">
        <FormField label="이름" value={name} onChangeText={setName} placeholder="실명" required />
        <FormField
          label="이메일"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          required
        />
        <FormField
          label="비밀번호"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          hint="영문·숫자 8자 이상"
          required
        />
      </FormSection>
      <ContentSection variant="settings" title="동의">
        <SettingsRow
          label="이용약관 및 개인정보 처리방침"
          switch={{ value: terms, onValueChange: setTerms }}
        />
        <SettingsRow
          label="마케팅 수신 (선택)"
          switch={{ value: marketing, onValueChange: setMarketing }}
          showSeparator={false}
        />
      </ContentSection>
      <FormActions
        primaryLabel="가입하기"
        onPrimaryPress={() => {
          if (!terms) {
            Alert.alert('약관 동의', '필수 약관에 동의해 주세요.');
            return;
          }
          Alert.alert('가입 완료', name || '환영합니다!');
        }}
      />
    </FormScreen>
  );
}
