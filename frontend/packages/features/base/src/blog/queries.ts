import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { postApi } from '@base/api'
import type { PostListParams, PostResponse } from '@base/api'

const PAGE_SIZE = 20

export function usePostsInfiniteQuery(params: Omit<PostListParams, 'page' | 'size'> = {}) {
  return useInfiniteQuery({
    queryKey: ['posts', params],
    queryFn: ({ pageParam }) =>
      postApi.list({ ...params, page: pageParam, size: PAGE_SIZE }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) =>
      lastPage.number + 1 < lastPage.totalPages ? lastPage.number + 1 : undefined,
  })
}

export function usePostQuery(id: number, initialData?: PostResponse) {
  return useQuery({
    queryKey: ['posts', id],
    queryFn: () => postApi.get(id),
    initialData,
    enabled: Number.isFinite(id) && id > 0,
  })
}
