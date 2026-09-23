import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import type { PostResponse, PostStatus } from '@base/api'
import { Badge, Box, Flex, HStack, Text, VStack } from '@seed-design/react'
import {
  ActionButton,
  Callout,
  TextField,
  TextFieldInput,
  TextFieldTextarea,
} from '@base/design-system'
import { usePostQuery } from '../queries'
import {
  useDeletePostMutation,
  usePublishPostMutation,
  useUnpublishPostMutation,
  useUpdatePostMutation,
} from '../mutations'

const STATUS_LABEL: Record<PostStatus, string> = {
  DRAFT: '초안',
  PUBLISHED: '게시됨',
  ARCHIVED: '보관됨',
}

const STATUS_TONE: Record<PostStatus, 'neutral' | 'positive' | 'warning'> = {
  DRAFT: 'neutral',
  PUBLISHED: 'positive',
  ARCHIVED: 'warning',
}

export function PostEditPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { id: idParam } = useParams()
  const id = Number(idParam)

  const postFromState = location.state?.post as PostResponse | undefined
  const { data: post, error, isLoading } = usePostQuery(id, postFromState)

  const { mutate: updatePost, isPending: isUpdating, error: updateError } = useUpdatePostMutation()
  const { mutate: publishPost, isPending: isPublishing } = usePublishPostMutation()
  const { mutate: unpublishPost, isPending: isUnpublishing } = useUnpublishPostMutation()
  const { mutate: deletePost, isPending: isDeleting } = useDeletePostMutation()

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [validationError, setValidationError] = useState<string | null>(null)
  const [initialized, setInitialized] = useState(false)

  useEffect(() => {
    if (post && !initialized) {
      setTitle(post.title)
      setContent(post.content)
      setInitialized(true)
    }
  }, [post, initialized])

  if (!Number.isFinite(id) || id <= 0) {
    return <Callout tone="critical" description="잘못된 글 ID입니다." />
  }

  if (isLoading && !postFromState) {
    return (
      <Flex justify="center" p="x6">
        <Text textStyle="t4Regular" color="fg.neutralMuted">
          글을 불러오는 중…
        </Text>
      </Flex>
    )
  }

  if ((error && !postFromState) || !post) {
    return (
      <VStack gap="x4">
        <Callout
          tone="critical"
          description={
            error?.message ??
            '글을 불러올 수 없습니다. 초안 글은 작성 직후에만 수정할 수 있습니다.'
          }
        />
        <ActionButton variant="neutralWeak" onClick={() => navigate('/posts')}>
          목록으로
        </ActionButton>
      </VStack>
    )
  }

  const isBusy = isUpdating || isPublishing || isUnpublishing || isDeleting

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setValidationError(null)

    const trimmedTitle = title.trim()
    const trimmedContent = content.trim()

    if (!trimmedTitle) {
      setValidationError('제목을 입력해 주세요.')
      return
    }
    if (!trimmedContent) {
      setValidationError('내용을 입력해 주세요.')
      return
    }

    updatePost({ id, data: { title: trimmedTitle, content: trimmedContent } })
  }

  const handlePublish = () => {
    publishPost(id, {
      onSuccess: (published) => navigate(`/posts/${published.id}`),
    })
  }

  const handleUnpublish = () => {
    unpublishPost(id)
  }

  const handleDelete = () => {
    if (!window.confirm('이 글을 삭제할까요?')) return
    deletePost(id, {
      onSuccess: () => navigate('/posts'),
    })
  }

  const displayError = validationError ?? updateError?.message ?? null

  return (
    <VStack gap="x6">
      <Flex align="flex-start" justify="space-between" gap="x4" flexWrap="wrap">
        <VStack gap="x1">
          <Text as="h2" textStyle="t9Bold">
            글 수정
          </Text>
          <HStack gap="x2" alignItems="center">
            <Badge tone={STATUS_TONE[post.status]} variant="weak">
              {STATUS_LABEL[post.status]}
            </Badge>
            <Text textStyle="t3Regular" color="fg.neutralSubtle">
              ID {post.id}
            </Text>
          </HStack>
        </VStack>
        <HStack gap="x2" flexWrap="wrap">
          {post.status === 'PUBLISHED' && (
            <ActionButton variant="neutralWeak" onClick={() => navigate(`/posts/${post.id}`)}>
              보기
            </ActionButton>
          )}
          <ActionButton variant="ghost" onClick={() => navigate('/posts')} disabled={isBusy}>
            목록
          </ActionButton>
        </HStack>
      </Flex>

      {displayError && <Callout tone="critical" description={displayError} />}

      <Box
        bg="bg.layerDefault"
        borderWidth={1}
        borderColor="stroke.neutralMuted"
        borderRadius="r3"
        p="x6"
      >
        <Box as="form" onSubmit={handleSubmit} display="flex" flexDirection="column" gap="x4">
          <TextField
            label="제목"
            value={title}
            onValueChange={({ value }) => setTitle(value)}
            required
            showRequiredIndicator
            disabled={isBusy}
          >
            <TextFieldInput placeholder="글 제목" required />
          </TextField>

          <TextField
            label="내용"
            value={content}
            onValueChange={({ value }) => setContent(value)}
            required
            showRequiredIndicator
            disabled={isBusy}
          >
            <TextFieldTextarea placeholder="글 내용" />
          </TextField>

          <HStack gap="x3" justify="space-between" flexWrap="wrap">
            <HStack gap="x2" flexWrap="wrap">
              {post.status !== 'PUBLISHED' && (
                <ActionButton
                  type="button"
                  variant="brandSolid"
                  onClick={handlePublish}
                  loading={isPublishing}
                  disabled={isBusy}
                >
                  게시
                </ActionButton>
              )}
              {post.status === 'PUBLISHED' && (
                <ActionButton
                  type="button"
                  variant="neutralWeak"
                  onClick={handleUnpublish}
                  loading={isUnpublishing}
                  disabled={isBusy}
                >
                  게시 취소
                </ActionButton>
              )}
              <ActionButton
                type="button"
                variant="criticalSolid"
                onClick={handleDelete}
                loading={isDeleting}
                disabled={isBusy}
              >
                삭제
              </ActionButton>
            </HStack>

            <HStack gap="x3" flexWrap="wrap">
              <ActionButton
                type="button"
                variant="ghost"
                onClick={() => navigate('/posts')}
                disabled={isBusy}
              >
                취소
              </ActionButton>
              <ActionButton type="submit" variant="brandSolid" loading={isUpdating} disabled={isBusy}>
                저장
              </ActionButton>
            </HStack>
          </HStack>
        </Box>
      </Box>
    </VStack>
  )
}
