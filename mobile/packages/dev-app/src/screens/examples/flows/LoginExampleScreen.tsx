import { useState } from 'react';
import { Alert } from 'react-native';
import { Button, Text, VStack } from '@base/mobile-design-system';
import { FormActions, FormField, FormScreen, FormSection } from '@base/mobile-ui';

export function LoginExampleScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <FormScreen title="로그인" subtitle="이메일과 비밀번호를 입력하세요">
      <FormSection title="계정">
        <FormField
          label="이메일"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholder="you@example.com"
        />
        <FormField
          label="비밀번호"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="8자 이상"
        />
      </FormSection>
      <FormActions
        primaryLabel="로그인"
        onPrimaryPress={() => Alert.alert('로그인', email || 'demo@base.app')}
      />
      <VStack gap="x3" style={{ marginTop: 24 }}>
        <Button label="Apple로 계속" variant="secondary" onPress={() => undefined} />
        <Button label="카카오로 계속" variant="secondary" onPress={() => undefined} />
        <Text variant="caption" tone="muted" style={{ textAlign: 'center' }}>
          비밀번호를 잊으셨나요?
        </Text>
      </VStack>
    </FormScreen>
  );
}
