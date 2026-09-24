import { useState } from 'react';
import { Alert } from 'react-native';
import { Button, Text, VStack } from '@base/mobile-design-system';
import { FormActions, FormField, FormScreen, FormSection } from '@base/mobile-ui';
import { createLogger, emailSchema, passwordSchema } from '@base/mobile-utils';

const log = createLogger('LoginExample');

function firstZodMessage(error: { issues: { message: string }[] }): string {
  return error.issues[0]?.message ?? '입력값을 확인해 주세요.';
}

export function LoginExampleScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState<string>();
  const [passwordError, setPasswordError] = useState<string>();

  const onSubmit = () => {
    const emailResult = emailSchema.safeParse(email);
    const passwordResult = passwordSchema.safeParse(password);
    setEmailError(emailResult.success ? undefined : firstZodMessage(emailResult.error));
    setPasswordError(
      passwordResult.success ? undefined : firstZodMessage(passwordResult.error),
    );
    if (!emailResult.success || !passwordResult.success) {
      log.debug('validation failed');
      return;
    }
    Alert.alert('로그인 (데모)', emailResult.data);
  };

  return (
    <FormScreen title="로그인" subtitle="@base/mobile-utils · Zod 검증 (저장 없음)">
      <FormSection title="계정">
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
          placeholder="8자 이상, 문자+숫자"
        />
      </FormSection>
      <FormActions primaryLabel="로그인" onPrimaryPress={onSubmit} />
      <VStack gap="x3" style={{ marginTop: 24 }}>
        <Button label="Apple로 계속" variant="secondary" onPress={() => undefined} />
        <Button label="카카오로 계속" variant="secondary" onPress={() => undefined} />
        <Text variant="caption" tone="muted" style={{ textAlign: 'center' }}>
          production 앱 `/login`은 AsyncStorage 세션까지 저장
        </Text>
      </VStack>
    </FormScreen>
  );
}
