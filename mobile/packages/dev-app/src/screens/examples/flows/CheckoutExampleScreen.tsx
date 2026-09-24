import { useState } from 'react';
import { Alert } from 'react-native';
import {
  FormActions,
  FormField,
  FormScreen,
  FormSection,
  NativeSegmentedControl,
  SettingsRow,
} from '@base/mobile-ui';

const PAYMENTS = ['카드', '계좌', '간편결제'];

export function CheckoutExampleScreen() {
  const [address, setAddress] = useState('서울 강남구 테헤란로 123');
  const [memo, setMemo] = useState('');
  const [paymentIndex, setPaymentIndex] = useState(0);
  const [saveCard, setSaveCard] = useState(true);

  return (
    <FormScreen title="주문/결제" subtitle="배송 · 결제 · 주문">
      <FormSection title="배송지">
        <FormField label="주소" value={address} onChangeText={setAddress} />
        <FormField
          label="배송 메모"
          value={memo}
          onChangeText={setMemo}
          placeholder="문 앞에 놓아주세요"
          multiline
        />
      </FormSection>
      <FormSection title="결제 수단">
        <NativeSegmentedControl
          values={[...PAYMENTS]}
          selectedIndex={paymentIndex}
          onSelectedIndexChange={setPaymentIndex}
          style={{ marginBottom: 12 }}
        />
        <SettingsRow
          label="다음에도 이 카드 사용"
          switch={{ value: saveCard, onValueChange: setSaveCard }}
          showSeparator={false}
        />
      </FormSection>
      <FormActions
        primaryLabel="101,000원 결제하기"
        onPrimaryPress={() => Alert.alert('결제', PAYMENTS[paymentIndex] ?? '카드')}
      />
    </FormScreen>
  );
}
