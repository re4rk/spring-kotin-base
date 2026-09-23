export type PostStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'

export interface PostCreateRequest {
  title: string
  content: string
}

export interface PostUpdateRequest {
  title: string
  content: string
}

export interface PostListParams {
  page?: number
  size?: number
}

export interface PostPageResponse {
  content: PostResponse[]
  totalElements: number
  totalPages: number
  number: number
  size: number
}

export interface PostResponse {
  id: number
  title: string
  content: string
  authorId: number
  status: PostStatus
  publishedAt: string | null
  createdAt: string
  updatedAt: string
}
