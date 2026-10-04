import { Alert, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { isApiError } from '@base/api-core';
import { haptics } from '@base/native';
import { useAuth } from '@base/store';
import { Text, VStack } from '@base/design-system';
import {
  FormActions,
  FormFieldControl,
  FormScreen,
  FormSection,
  useAppForm,
} from '@base/ui';
import { createLogger, formatDate } from '@base/utils';

import { openProductApp } from './productLink';
import { AUTH_ROUTES } from './routes';
import { loginFormSchema, type LoginFormValues } from './formSchemas';

const log = createLogger('Login');

export function LoginScreen() {
  const router = useRouter();
  const { signIn } = useAuth();
  const form = useAppForm(loginFormSchema, {
    defaultValues: { email: '', password: '' },
  });

  const onValid = async (values: LoginFormValues) => {
    try {
      const session = await signIn({
        email: values.email.trim(),
        password: values.password,
      });
      await haptics.success();
      Alert.alert(
        '로그인',
        `${session.name} (${session.email})\n${formatDate(session.loggedInAt, { dateStyle: 'medium', timeStyle: 'short' })}`,
        [
          { text: '제품 앱', onPress: () => void openProductApp('(tabs)') },
          { text: '확인', style: 'cancel' },
        ],
      );
    } catch (e) {
      log.error('login failed', e);
      await haptics.error();
      const message = isApiError(e) ? e.message : '로그인에 실패했습니다.';
      Alert.alert('로그인 실패', message);
    }
  };

  const { isSubmitting } = form.formState;

  return (
    <FormScreen title="로그인" subtitle="@base/auth · @base/api-core mock">
      <FormSection
        title="계정"
        footer="데모: demo@example.com / demo1234 · TODO: HTTP /auth/login">
        <FormFieldControl
          control={form.control}
          name="email"
          label="이메일"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          placeholder="you@example.com"
        />
        <FormFieldControl
          control={form.control}
          name="password"
          label="비밀번호"
          secureTextEntry
          autoComplete="password"
          placeholder="8자 이상, 문자+숫자"
        />
      </FormSection>

      <FormActions
        primaryLabel="로그인"
        onPrimaryPress={() => void form.handleSubmit(onValid)()}
        primaryLoading={isSubmitting}
        primaryDisabled={isSubmitting}
      />

      <VStack gap="x2" style={{ marginTop: 24, alignItems: 'center' }}>
        <Pressable onPress={() => router.push(AUTH_ROUTES.signup)} disabled={isSubmitting}>
          <Text variant="body" tone="interactive">
            계정이 없으신가요? 회원가입
          </Text>
        </Pressable>
        <Text variant="caption" tone="muted" style={{ textAlign: 'center' }}>
          Apple · 카카오 — API 연동 후 활성화 (TODO)
        </Text>
      </VStack>
    </FormScreen>
  );
}
