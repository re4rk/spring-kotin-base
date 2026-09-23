import { request } from '../client'
import type {
  PostCreateRequest,
  PostListParams,
  PostPageResponse,
  PostResponse,
  PostUpdateRequest,
} from './types'

function buildQuery(params: PostListParams): string {
  const search = new URLSearchParams()
  if (params.page != null) search.set('page', String(params.page))
  if (params.size != null) search.set('size', String(params.size))
  const qs = search.toString()
  return qs ? `?${qs}` : ''
}

export const postApi = {
  list: (params: PostListParams = {}) =>
    request<PostPageResponse>(`/posts${buildQuery(params)}`, {}),

  get: (id: number) => request<PostResponse>(`/posts/${id}`, {}),

  create: (data: PostCreateRequest) =>
    request<PostResponse>('/posts', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: number, data: PostUpdateRequest) =>
    request<PostResponse>(`/posts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  publish: (id: number) =>
    request<PostResponse>(`/posts/${id}/publish`, {
      method: 'POST',
    }),

  unpublish: (id: number) =>
    request<PostResponse>(`/posts/${id}/unpublish`, {
      method: 'POST',
    }),

  delete: (id: number) =>
    request<void>(`/posts/${id}`, {
      method: 'DELETE',
    }),
}
