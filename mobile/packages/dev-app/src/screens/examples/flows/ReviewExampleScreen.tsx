import { useState } from 'react';
import { Alert, Pressable } from 'react-native';
import { HStack, Text } from '@base/mobile-design-system';
import { FormActions, FormField, FormScreen, FormSection } from '@base/mobile-ui';

const STARS = [1, 2, 3, 4, 5] as const;

export function ReviewExampleScreen() {
  const [rating, setRating] = useState(4);
  const [body, setBody] = useState('');

  return (
    <FormScreen title="리뷰" subtitle="별점 · 후기 작성">
      <FormSection title="별점">
        <HStack gap="x2">
          {STARS.map((star) => (
            <Pressable key={star} hitSlop={6} onPress={() => setRating(star)}>
              <Text
                variant="title"
                tone={star <= rating ? 'primary' : 'muted'}
                style={{ fontSize: 32 }}>
                ★
              </Text>
            </Pressable>
          ))}
        </HStack>
      </FormSection>
      <FormSection title="후기">
        <FormField
          label="내용"
          value={body}
          onChangeText={setBody}
          multiline
          placeholder="상품은 어떠셨나요?"
        />
      </FormSection>
      <FormActions
        primaryLabel="리뷰 등록"
        onPrimaryPress={() => Alert.alert('등록', `${rating}점 · ${body.slice(0, 20) || '…'}`)}
      />
    </FormScreen>
  );
}
