import { useState } from 'react';
import { FormField, ContentScreen, ContentSection, ListRow } from '@base/mobile-ui';

const RECENT = ['무선 이어폰', '키보드', '모니터 암'];
const TRENDING = ['에어팟', '맥북', '캠핑 의자'];

export function SearchExampleScreen() {
  const [query, setQuery] = useState('');

  return (
    <ContentScreen title="검색" subtitle="FormField · 최근 · 추천">
      <FormField
        label="검색어"
        value={query}
        onChangeText={setQuery}
        placeholder="상품, 브랜드, 카테고리"
        autoFocus
      />
      <ContentSection title="최근 검색" variant="settings">
        {RECENT.map((term, i) => (
          <ListRow
            key={term}
            title={term}
            onPress={() => setQuery(term)}
            showSeparator={i < RECENT.length - 1}
          />
        ))}
      </ContentSection>
      <ContentSection title="인기 검색어" variant="settings">
        {TRENDING.map((term, i) => (
          <ListRow
            key={term}
            title={term}
            value={`${(i + 1) * 3}위`}
            onPress={() => setQuery(term)}
            showSeparator={i < TRENDING.length - 1}
          />
        ))}
      </ContentSection>
    </ContentScreen>
  );
}
