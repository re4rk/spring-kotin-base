import { useState } from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@base/mobile-store';
import { Button, Text, VStack } from '@base/mobile-design-system';
import { FormActions, FormField, FormScreen, FormSection } from '@base/mobile-ui';
import {
  createLogger,
  emailSchema,
  formatDate,
  passwordSchema,
} from '@base/mobile-utils';

const log = createLogger('Login');

function firstZodMessage(error: { issues: { message: string }[] }): string {
  return error.issues[0]?.message ?? '입력값을 확인해 주세요.';
}

export function LoginScreen() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState<string>();
  const [passwordError, setPasswordError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);

  const validate = (): boolean => {
    const emailResult = emailSchema.safeParse(email);
    const passwordResult = passwordSchema.safeParse(password);

    setEmailError(emailResult.success ? undefined : firstZodMessage(emailResult.error));
    setPasswordError(
      passwordResult.success ? undefined : firstZodMessage(passwordResult.error),
    );

    return emailResult.success && passwordResult.success;
  };

  const onSubmit = async () => {
    if (!validate()) {
      log.debug('validation failed');
      return;
    }

    setSubmitting(true);
    try {
      const session = await signIn(email.trim());
      Alert.alert(
        '로그인 (임시)',
        `${session.email}\n${formatDate(session.loggedInAt, { dateStyle: 'medium', timeStyle: 'short' })}`,
        [{ text: '확인', onPress: () => router.replace('/(tabs)') }],
      );
    } catch (e) {
      log.error('login failed', e);
      Alert.alert('오류', '세션 저장에 실패했습니다.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <FormScreen title="로그인" subtitle="임시 · mobile-utils + mobile-store">
      <FormSection title="계정" footer="서버 없음. Zod 통과 시 @base/mobile-store 세션 저장.">
        <FormField
          label="이메일"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            if (emailError) setEmailError(undefined);
          }}
          error={emailError}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          placeholder="you@example.com"
        />
        <FormField
          label="비밀번호"
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            if (passwordError) setPasswordError(undefined);
          }}
          error={passwordError}
          secureTextEntry
          autoComplete="password"
          placeholder="8자 이상, 문자+숫자"
        />
      </FormSection>

      <FormActions
        primaryLabel="로그인"
        onPrimaryPress={() => void onSubmit()}
        primaryLoading={submitting}
        primaryDisabled={submitting}
      />

      <VStack gap="x3" style={{ marginTop: 24 }}>
        <Button label="Apple로 계속" variant="secondary" onPress={() => undefined} disabled />
        <Button label="카카오로 계속" variant="secondary" onPress={() => undefined} disabled />
        <Text variant="caption" tone="muted" style={{ textAlign: 'center' }}>
          소셜 로그인은 API 연동 후 활성화
        </Text>
      </VStack>
    </FormScreen>
  );
}
