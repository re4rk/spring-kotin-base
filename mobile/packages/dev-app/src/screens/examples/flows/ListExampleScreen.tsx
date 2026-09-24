import { useState } from 'react';
import { ContentScreen, ContentSection, ListRow, NativeSegmentedControl } from '@base/mobile-ui';

const FILTERS = ['전체', '진행중', '완료'];

const ROWS = [
  { title: '주문 #1042', subtitle: '배송 중 · 오늘 도착', value: '89,000원' },
  { title: '주문 #1038', subtitle: '배송 완료', value: '12,000원' },
  { title: '주문 #1031', subtitle: '취소됨', value: '45,000원' },
  { title: '주문 #1020', subtitle: '배송 완료', value: '23,500원' },
] as const;

export function ListExampleScreen() {
  const [filter, setFilter] = useState(0);

  return (
    <ContentScreen title="리스트" subtitle="필터 · ListRow">
      <NativeSegmentedControl
        values={[...FILTERS]}
        selectedIndex={filter}
        onSelectedIndexChange={setFilter}
        style={{ marginBottom: 16 }}
      />
      <ContentSection variant="settings" title={`${FILTERS[filter]} (${ROWS.length})`}>
        {ROWS.map((row, i) => (
          <ListRow
            key={row.title}
            title={row.title}
            subtitle={row.subtitle}
            value={row.value}
            showSeparator={i < ROWS.length - 1}
          />
        ))}
      </ContentSection>
    </ContentScreen>
  );
}
