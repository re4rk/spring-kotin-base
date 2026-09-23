import { useState } from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import {
  FormActions,
  FormField,
  FormScreen,
  FormSection,
  NativeField,
  NativePicker,
} from '@base/mobile-ui';

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function FormDemoScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bio, setBio] = useState('');
  const [fruit, setFruit] = useState('apple');
  const [submitting, setSubmitting] = useState(false);
  const [emailError, setEmailError] = useState<string | undefined>();

  const handleSubmit = () => {
    const nextEmailError = isValidEmail(email) ? undefined : '올바른 이메일을 입력하세요.';
    setEmailError(nextEmailError);
    if (nextEmailError || !name.trim()) {
      if (!name.trim()) {
        Alert.alert('입력 확인', '이름을 입력하세요.');
      }
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      Alert.alert('제출됨', `${name.trim()} · ${email.trim()}`, [
        { text: '확인', onPress: () => router.back() },
      ]);
    }, 600);
  };

  return (
    <FormScreen subtitle="FormField · FormSection · FormActions">
      <FormSection title="기본 정보">
        <FormField
          label="이름"
          required
          value={name}
          onChangeText={setName}
          placeholder="홍길동"
          autoCapitalize="words"
          returnKeyType="next"
        />
        <FormField
          label="이메일"
          required
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            if (emailError) {
              setEmailError(undefined);
            }
          }}
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          error={emailError}
          style={{ marginBottom: 0 }}
        />
      </FormSection>

      <FormSection title="네이티브" footer="NativeField + NativePicker · DS 라벨 + community">
        <NativeField label="좋아하는 과일" hint="NativePicker">
          <NativePicker
            selectedValue={fruit}
            onValueChange={(value) => typeof value === 'string' && setFruit(value)}
            items={[
              { label: '사과', value: 'apple' },
              { label: '바나나', value: 'banana' },
            ]}
          />
        </NativeField>
      </FormSection>

      <FormSection title="추가">
        <FormField
          label="소개"
          hint="공개 프로필에 표시됩니다."
          value={bio}
          onChangeText={setBio}
          placeholder="한 줄 소개"
          multiline
          style={{ marginBottom: 0 }}
        />
      </FormSection>

      <FormActions
        primaryLabel="저장"
        primaryLoading={submitting}
        onPrimaryPress={handleSubmit}
        secondaryLabel="취소"
        onSecondaryPress={() => router.back()}
      />
    </FormScreen>
  );
}
