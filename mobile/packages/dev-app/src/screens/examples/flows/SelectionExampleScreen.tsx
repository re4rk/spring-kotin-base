import { useState } from 'react';
import { Alert, View } from 'react-native';
import { Button, Text, useTheme } from '@base/mobile-design-system';
import { ContentScreen, Section, ListRow } from '@base/mobile-ui';

const OPTIONS = ['택배 배송', '새벽 배송', '매장 픽업'] as const;

export function SelectionExampleScreen() {
  const theme = useTheme();
  const [selected, setSelected] = useState<(typeof OPTIONS)[number]>('택배 배송');
  const [multi, setMulti] = useState<string[]>(['알림']);

  const toggleMulti = (label: string) => {
    setMulti((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label],
    );
  };

  return (
    <ContentScreen title="선택" subtitle="단일 · 다중 선택 ListRow">
      <Section title="배송 방법">
        {OPTIONS.map((opt, i) => (
          <ListRow
            key={opt}
            title={opt}
            trailing={selected === opt ? <Text tone="primary">✓</Text> : undefined}
            onPress={() => setSelected(opt)}
            showChevron={false}
            showSeparator={i < OPTIONS.length - 1}
          />
        ))}
      </Section>
      <Section title="수신 채널 (다중)">
        {['알림', 'SMS', '이메일'].map((label, i) => (
          <ListRow
            key={label}
            title={label}
            trailing={multi.includes(label) ? <Text tone="primary">✓</Text> : undefined}
            onPress={() => toggleMulti(label)}
            showChevron={false}
            showSeparator={i < 2}
          />
        ))}
      </Section>
      <View style={{ marginTop: theme.spacing.x6 }}>
        <Button
          label="선택 완료"
          onPress={() => Alert.alert('선택', `${selected} · ${multi.join(', ')}`)}
        />
      </View>
    </ContentScreen>
  );
}
