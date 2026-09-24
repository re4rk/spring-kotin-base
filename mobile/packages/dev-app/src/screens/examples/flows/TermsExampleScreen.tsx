import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Button, Text, useTheme } from '@base/mobile-design-system';

const TERMS = `제1조 (목적)
본 약관은 base 서비스(이하 "서비스")의 이용과 관련하여 회사와 이용자 간 권리·의무를 정합니다.

제2조 (정의)
"이용자"란 본 약관에 동의하고 서비스를 이용하는 자를 말합니다.

제3조 (약관의 효력)
회사는 관련 법령을 위반하지 않는 범위에서 약관을 변경할 수 있으며, 변경 시 공지합니다.

(데모) 아래 내용은 예시용 더미 텍스트입니다. 실제 서비스 약관으로 교체하세요.
`.repeat(2);

export function TermsExampleScreen() {
  const theme = useTheme();
  const [agreed, setAgreed] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background.secondary }}>
      <ScrollView
        contentContainerStyle={{
          padding: theme.spacing.x6,
          paddingBottom: theme.spacing.x16,
        }}>
        <Text variant="title" style={{ marginBottom: theme.spacing.x4 }}>
          이용약관
        </Text>
        <Text variant="body" tone="secondary">
          {TERMS}
        </Text>
      </ScrollView>
      <View
        style={{
          padding: theme.spacing.x6,
          paddingBottom: theme.spacing.x8,
          borderTopWidth: 1,
          borderTopColor: theme.colors.border.muted,
          backgroundColor: theme.colors.background.primary,
        }}>
        <Button
          label={agreed ? '동의 완료 (데모)' : '동의하고 계속'}
          onPress={() => setAgreed(true)}
          disabled={agreed}
        />
      </View>
    </View>
  );
}
