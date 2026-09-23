export type FeedItem = {
  id: string;
  title: string;
  excerpt: string;
  index: number;
};

const TOTAL_ITEMS = 96;
const MOCK_LATENCY_MS = 550;

function delay(ms: number) {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
}

/** Placeholder paginated feed until `@base/api` is wired. */
export async function fetchFeedPage(page: number, pageSize: number): Promise<FeedItem[]> {
  await delay(MOCK_LATENCY_MS);

  const start = page * pageSize;
  if (start >= TOTAL_ITEMS) {
    return [];
  }

  const count = Math.min(pageSize, TOTAL_ITEMS - start);

  return Array.from({ length: count }, (_, offset) => {
    const index = start + offset + 1;
    return {
      id: `feed-${index}`,
      index,
      title: `Post #${index}`,
      excerpt: `Mock excerpt for item ${index}. Pull to refresh or scroll to load more.`,
    };
  });
}
