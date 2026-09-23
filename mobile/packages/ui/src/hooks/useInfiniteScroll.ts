import { useCallback, useEffect, useRef, useState } from 'react';

type InfiniteScrollStatus = 'idle' | 'loading' | 'loadingMore' | 'refreshing';

export type UseInfiniteScrollOptions<T> = {
  pageSize: number;
  fetchPage: (page: number, pageSize: number) => Promise<T[]>;
};

export type UseInfiniteScrollResult<T> = {
  items: T[];
  status: InfiniteScrollStatus;
  error: Error | null;
  hasMore: boolean;
  loadMore: () => void;
  refresh: () => void;
  retry: () => void;
};

export function useInfiniteScroll<T>({
  pageSize,
  fetchPage,
}: UseInfiniteScrollOptions<T>): UseInfiniteScrollResult<T> {
  const [items, setItems] = useState<T[]>([]);
  const [status, setStatus] = useState<InfiniteScrollStatus>('idle');
  const [error, setError] = useState<Error | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const pageRef = useRef(0);
  const inFlightRef = useRef(false);
  const hasMoreRef = useRef(true);
  const fetchPageRef = useRef(fetchPage);

  useEffect(() => {
    fetchPageRef.current = fetchPage;
  }, [fetchPage]);

  const applyPage = useCallback((pageItems: T[], mode: 'replace' | 'append') => {
    setItems((prev) => (mode === 'replace' ? pageItems : [...prev, ...pageItems]));
    const nextHasMore = pageItems.length >= pageSize;
    hasMoreRef.current = nextHasMore;
    setHasMore(nextHasMore);
    pageRef.current += 1;
  }, [pageSize]);

  const runFetch = useCallback(
    async (mode: 'initial' | 'more' | 'refresh') => {
      if (inFlightRef.current) {
        return;
      }
      if (mode === 'more' && !hasMoreRef.current) {
        return;
      }

      inFlightRef.current = true;
      setError(null);
      setStatus(mode === 'refresh' ? 'refreshing' : mode === 'more' ? 'loadingMore' : 'loading');

      const page = mode === 'more' ? pageRef.current : 0;
      if (mode !== 'more') {
        pageRef.current = 0;
      }

      try {
        const pageItems = await fetchPageRef.current(page, pageSize);
        applyPage(pageItems, mode === 'more' ? 'append' : 'replace');
      } catch (cause) {
        const nextError = cause instanceof Error ? cause : new Error('Failed to load');
        setError(nextError);
        if (mode !== 'more') {
          setItems([]);
          pageRef.current = 0;
          hasMoreRef.current = true;
          setHasMore(true);
        }
      } finally {
        inFlightRef.current = false;
        setStatus('idle');
      }
    },
    [applyPage, pageSize],
  );

  useEffect(() => {
    void runFetch('initial');
  }, [runFetch]);

  const loadMore = useCallback(() => {
    if (status !== 'idle' || !hasMore) {
      return;
    }
    void runFetch('more');
  }, [hasMore, runFetch, status]);

  const refresh = useCallback(() => {
    void runFetch('refresh');
  }, [runFetch]);

  const retry = useCallback(() => {
    if (items.length === 0) {
      void runFetch('initial');
      return;
    }
    void runFetch('more');
  }, [items.length, runFetch]);

  return {
    items,
    status,
    error,
    hasMore,
    loadMore,
    refresh,
    retry,
  };
}
