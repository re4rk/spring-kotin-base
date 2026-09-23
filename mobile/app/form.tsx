import { useState } from 'react';
import { Alert } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import {
  FormActions,
  FormField,
  FormScreen,
  FormSection,
} from '@base/mobile-ui';

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export default function FormDemoScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bio, setBio] = useState('');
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
    <>
      <Stack.Screen options={{ title: '샘플 폼' }} />
      <FormScreen subtitle="FormField · FormSection · FormActions 템플릿 데모입니다.">
        <FormSection title="기본 정보" footer="API 연동 전까지는 로컬 state로만 검증합니다.">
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
    </>
  );
}
