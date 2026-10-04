import { useCallback, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import { useRouter, useSegments, type Href } from 'expo-router';
import { useDevShellNav } from '../../../devShellNav';
import {
  ConsentBlock,
  ConsentRow,
  FormActions,
  FormField,
  FormScreen,
  FormSection,
} from '@base/ui';

type RequiredConsentKey = 'terms' | 'privacy' | 'age';

export function SignUpExampleScreen() {
  const router = useRouter();
  const shell = useDevShellNav();
  const segments = useSegments();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [required, setRequired] = useState<Record<RequiredConsentKey, boolean>>({
    terms: false,
    privacy: false,
    age: false,
  });
  const [marketing, setMarketing] = useState(false);
  const [events, setEvents] = useState(false);

  const allRequiredChecked = useMemo(
    () => required.terms && required.privacy && required.age,
    [required],
  );

  const setAgreeAllRequired = useCallback((next: boolean) => {
    setRequired({ terms: next, privacy: next, age: next });
  }, []);

  const patchRequired = useCallback((key: RequiredConsentKey, next: boolean) => {
    setRequired((prev) => ({ ...prev, [key]: next }));
  }, []);

  const openTerms = useCallback(() => {
    if (shell) {
      shell.open('examples/terms');
      return;
    }
    const embedded = segments[0] === 'dev';
    const href = (embedded ? '/dev/examples/terms' : '/examples/terms') as Href;
    router.push(href);
  }, [router, segments, shell]);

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

      <ConsentBlock
        kind="required"
        agreeAll={{ checked: allRequiredChecked, onCheckedChange: setAgreeAllRequired }}>
        <ConsentRow
          label="[필수] 서비스 이용약관"
          checked={required.terms}
          onCheckedChange={(next) => patchRequired('terms', next)}
          onViewDetail={openTerms}
        />
        <ConsentRow
          label="[필수] 개인정보 수집 및 이용"
          checked={required.privacy}
          onCheckedChange={(next) => patchRequired('privacy', next)}
          onViewDetail={openTerms}
        />
        <ConsentRow
          label="[필수] 만 14세 이상입니다"
          checked={required.age}
          onCheckedChange={(next) => patchRequired('age', next)}
          showSeparator={false}
        />
      </ConsentBlock>

      <ConsentBlock kind="optional">
        <ConsentRow
          label="[선택] 마케팅 정보 수신"
          description="이메일 · 푸시"
          checked={marketing}
          onCheckedChange={setMarketing}
        />
        <ConsentRow
          label="[선택] 이벤트 · 혜택 알림"
          checked={events}
          onCheckedChange={setEvents}
          showSeparator={false}
        />
      </ConsentBlock>

      <FormActions
        primaryLabel="가입하기"
        primaryDisabled={!allRequiredChecked}
        onPrimaryPress={() => {
          if (!allRequiredChecked) {
            Alert.alert('필수 동의', '필수 항목에 모두 동의해 주세요.');
            return;
          }
          Alert.alert(
            '가입 완료',
            `${name || '회원'} · 선택: ${[marketing && '마케팅', events && '이벤트'].filter(Boolean).join(', ') || '없음'}`,
          );
        }}
      />
    </FormScreen>
  );
}
