import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, StyleSheet, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Text, useTheme } from '@base/design-system';
import { ContentScreen, ListRow } from '@base/ui';
import { createLogger } from '@base/utils';

import { readMemoBody } from '../memo/memoStorage';
import { MEMO_ROUTES } from '../memo/routes';

const log = createLogger('MemoSearch');

const SNIPPET_RADIUS = 28;
const MAX_SNIPPETS = 12;

type MemoMatch = {
  id: string;
  excerpt: string;
};

function findMemoMatches(text: string, query: string): MemoMatch[] {
  const q = query.trim();
  if (!q) {
    return [];
  }

  const lower = text.toLowerCase();
  const needle = q.toLowerCase();
  const matches: MemoMatch[] = [];
  let from = 0;

  while (matches.length < MAX_SNIPPETS) {
    const at = lower.indexOf(needle, from);
    if (at === -1) {
      break;
    }

    const start = Math.max(0, at - SNIPPET_RADIUS);
    const end = Math.min(text.length, at + needle.length + SNIPPET_RADIUS);
    let excerpt = text.slice(start, end).replace(/\s+/g, ' ').trim();
    if (start > 0) {
      excerpt = `…${excerpt}`;
    }
    if (end < text.length) {
      excerpt = `${excerpt}…`;
    }

    matches.push({ id: `${at}-${matches.length}`, excerpt });
    from = at + needle.length;
  }

  return matches;
}

/** Search 탭 — 저장된 메모 본문 검색 */
export function SearchScreen({
  includeTopInset = true,
  onOpenArchive,
}: {
  includeTopInset?: boolean;
  onOpenArchive?: () => void;
} = {}) {
  const theme = useTheme();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const text = await readMemoBody();
        if (!cancelled) {
          setBody(text);
        }
      } catch (e) {
        log.error('load failed', e);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const matches = useMemo(() => findMemoMatches(body, query), [body, query]);
  const trimmedQuery = query.trim();

  return (
    <ContentScreen
      title="Search"
      subtitle="저장된 메모 검색"
      keyboardAvoiding
      includeTopInset={includeTopInset}>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="메모 내용 검색…"
        placeholderTextColor={theme.colors.text.muted}
        autoCapitalize="none"
        autoCorrect={false}
        clearButtonMode="while-editing"
        style={[
          theme.typography.variants.body,
          styles.input,
          {
            color: theme.colors.text.primary,
            backgroundColor: theme.colors.background.secondary,
            borderColor: theme.colors.border.muted,
            borderRadius: theme.radius.md,
          },
        ]}
      />

      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator color={theme.colors.interactive.primary} />
        </View>
      ) : trimmedQuery.length === 0 ? (
        <Text variant="caption" tone="muted" style={{ marginTop: theme.spacing.x4 }}>
          {body.length === 0
            ? '저장된 메모가 없습니다. Add 탭에서 작성하세요.'
            : '검색어를 입력하면 메모 본문에서 찾습니다.'}
        </Text>
      ) : matches.length === 0 ? (
        <Text variant="body" tone="secondary" style={{ marginTop: theme.spacing.x4 }}>
          일치하는 내용 없음
        </Text>
      ) : (
        <View style={{ marginTop: theme.spacing.x4 }}>
          {matches.map((item, index) => (
            <ListRow
              key={item.id}
              title={item.excerpt}
              subtitle="Archive에서 보기"
              onPress={() => {
                if (onOpenArchive) {
                  onOpenArchive();
                  return;
                }
                router.push(MEMO_ROUTES.archive);
              }}
              showSeparator={index < matches.length - 1}
            />
          ))}
        </View>
      )}
    </ContentScreen>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 48,
  },
  loader: {
    paddingVertical: 32,
    alignItems: 'center',
  },
});
