import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
  type FlatListProps,
  type ListRenderItem,
} from 'react-native';
import { Button, Text, useTheme } from '@base/mobile-design-system';

import type { UseInfiniteScrollResult } from '../hooks/useInfiniteScroll';

export type InfiniteScrollLabels = {
  empty?: string;
  end?: string;
  retry?: string;
};

type InfiniteScrollViewProps<T> = {
  infinite: Pick<
    UseInfiniteScrollResult<T>,
    'items' | 'status' | 'error' | 'hasMore' | 'loadMore' | 'refresh' | 'retry'
  >;
  renderItem: ListRenderItem<T>;
  keyExtractor: (item: T, index: number) => string;
  labels?: InfiniteScrollLabels;
  ListHeaderComponent?: FlatListProps<T>['ListHeaderComponent'];
  contentContainerStyle?: FlatListProps<T>['contentContainerStyle'];
  onEndReachedThreshold?: number;
  initialNumToRender?: number;
  maxToRenderPerBatch?: number;
  windowSize?: number;
};

const defaultLabels: Required<InfiniteScrollLabels> = {
  empty: '표시할 항목이 없습니다.',
  end: '마지막 항목입니다.',
  retry: '다시 시도',
};

export function InfiniteScrollView<T>({
  infinite,
  renderItem,
  keyExtractor,
  labels,
  ListHeaderComponent,
  contentContainerStyle,
  onEndReachedThreshold = 0.35,
  initialNumToRender = 10,
  maxToRenderPerBatch = 10,
  windowSize = 7,
}: InfiniteScrollViewProps<T>) {
  const theme = useTheme();
  const { items, status, error, hasMore, loadMore, refresh, retry } = infinite;
  const copy = { ...defaultLabels, ...labels };

  const isInitialLoading = status === 'loading' && items.length === 0;
  const isLoadingMore = status === 'loadingMore';

  return (
    <FlatList
      data={items}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      ListHeaderComponent={ListHeaderComponent}
      contentContainerStyle={[styles.content, contentContainerStyle]}
      initialNumToRender={initialNumToRender}
      maxToRenderPerBatch={maxToRenderPerBatch}
      windowSize={windowSize}
      refreshControl={
        <RefreshControl
          refreshing={status === 'refreshing'}
          onRefresh={refresh}
          tintColor={theme.colors.interactive.primary}
        />
      }
      onEndReached={loadMore}
      onEndReachedThreshold={onEndReachedThreshold}
      ListEmptyComponent={
        isInitialLoading ? (
          <View style={styles.centered}>
            <ActivityIndicator color={theme.colors.interactive.primary} />
          </View>
        ) : error ? (
          <View style={styles.centered}>
            <Text variant="body" tone="onSurface" style={styles.message}>
              {error.message}
            </Text>
            <Button variant="secondary" label={copy.retry} onPress={retry} />
          </View>
        ) : (
          <View style={styles.centered}>
            <Text variant="body" tone="onSurfaceMuted">
              {copy.empty}
            </Text>
          </View>
        )
      }
      ListFooterComponent={
        isLoadingMore ? (
          <View style={styles.footer}>
            <ActivityIndicator color={theme.colors.interactive.primary} />
          </View>
        ) : error && items.length > 0 ? (
          <View style={styles.footer}>
            <Text variant="caption" tone="onSurfaceMuted" style={styles.message}>
              {error.message}
            </Text>
            <Button variant="secondary" label={copy.retry} onPress={retry} />
          </View>
        ) : !hasMore && items.length > 0 ? (
          <View style={styles.footer}>
            <Text variant="caption" tone="onSurfaceMuted">
              {copy.end}
            </Text>
          </View>
        ) : null
      }
    />
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    gap: 12,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
    gap: 8,
  },
  message: {
    textAlign: 'center',
  },
});
