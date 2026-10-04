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
import { createLogger } from '@base/utils';

import { openProductApp } from './productLink';
import { AUTH_ROUTES } from './routes';
import { signUpFormSchema, type SignUpFormValues } from './formSchemas';

const log = createLogger('SignUp');

export function SignUpScreen() {
  const router = useRouter();
  const { signUp } = useAuth();
  const form = useAppForm(signUpFormSchema, {
    defaultValues: { name: '', email: '', password: '' },
  });

  const onValid = async (values: SignUpFormValues) => {
    try {
      const session = await signUp({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
      });
      await haptics.success();
      Alert.alert('가입 완료', `${session.name}님, 환영합니다.`, [
        { text: '제품 앱', onPress: () => void openProductApp('(tabs)') },
        { text: '확인', style: 'cancel' },
      ]);
    } catch (e) {
      log.error('signup failed', e);
      await haptics.error();
      const message = isApiError(e) ? e.message : '회원가입에 실패했습니다.';
      Alert.alert('회원가입 실패', message);
    }
  };

  const { isSubmitting } = form.formState;

  return (
    <FormScreen title="회원가입" subtitle="@base/auth · @base/api-core mock">
      <FormSection
        title="계정"
        footer="TODO: 실제 /auth/register HTTP 연동. 지금은 메모리 mock 저장.">
        <FormFieldControl
          control={form.control}
          name="name"
          label="이름"
          autoComplete="name"
          placeholder="홍길동"
        />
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
          autoComplete="new-password"
          placeholder="8자 이상, 문자+숫자"
        />
      </FormSection>

      <FormActions
        primaryLabel="가입하기"
        onPrimaryPress={() => void form.handleSubmit(onValid)()}
        primaryLoading={isSubmitting}
        primaryDisabled={isSubmitting}
      />

      <VStack gap="x2" style={{ marginTop: 24, alignItems: 'center' }}>
        <Pressable onPress={() => router.replace(AUTH_ROUTES.login)} disabled={isSubmitting}>
          <Text variant="body" tone="interactive">
            이미 계정이 있으신가요? 로그인
          </Text>
        </Pressable>
      </VStack>
    </FormScreen>
  );
}
