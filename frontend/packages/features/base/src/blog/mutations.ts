import { useMutation, useQueryClient } from '@tanstack/react-query'
import { postApi } from '@base/api'
import type { PostCreateRequest, PostUpdateRequest } from '@base/api'

export function useCreatePostMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: PostCreateRequest) => postApi.create(data),
    onSuccess: (post) => {
      queryClient.setQueryData(['posts', post.id], post)
      queryClient.invalidateQueries({ queryKey: ['posts'] })
    },
  })
}

export function useUpdatePostMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: PostUpdateRequest }) =>
      postApi.update(id, data),
    onSuccess: (post) => {
      queryClient.setQueryData(['posts', post.id], post)
      queryClient.invalidateQueries({ queryKey: ['posts'] })
    },
  })
}

export function usePublishPostMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => postApi.publish(id),
    onSuccess: (post) => {
      queryClient.setQueryData(['posts', post.id], post)
      queryClient.invalidateQueries({ queryKey: ['posts'] })
    },
  })
}

export function useUnpublishPostMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => postApi.unpublish(id),
    onSuccess: (post) => {
      queryClient.setQueryData(['posts', post.id], post)
      queryClient.invalidateQueries({ queryKey: ['posts'] })
    },
  })
}

export function useDeletePostMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => postApi.delete(id),
    onSuccess: (_data, id) => {
      queryClient.removeQueries({ queryKey: ['posts', id] })
      queryClient.invalidateQueries({ queryKey: ['posts'] })
    },
  })
}
