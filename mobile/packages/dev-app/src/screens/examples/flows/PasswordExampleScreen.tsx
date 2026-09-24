import { useState } from 'react';
import { Alert } from 'react-native';
import { FormActions, FormField, FormScreen, FormSection } from '@base/mobile-ui';

export function PasswordExampleScreen() {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');

  const mismatch = confirm.length > 0 && next !== confirm;

  return (
    <FormScreen title="비밀번호" subtitle="재설정 · 확인">
      <FormSection title="변경">
        <FormField
          label="현재 비밀번호"
          value={current}
          onChangeText={setCurrent}
          secureTextEntry
        />
        <FormField
          label="새 비밀번호"
          value={next}
          onChangeText={setNext}
          secureTextEntry
          hint="8자 이상, 영문·숫자"
        />
        <FormField
          label="새 비밀번호 확인"
          value={confirm}
          onChangeText={setConfirm}
          secureTextEntry
          error={mismatch ? '비밀번호가 일치하지 않습니다' : undefined}
        />
      </FormSection>
      <FormActions
        primaryLabel="변경하기"
        primaryDisabled={mismatch || !next || !confirm}
        onPrimaryPress={() => Alert.alert('변경', '비밀번호가 변경되었습니다.')}
      />
    </FormScreen>
  );
}
