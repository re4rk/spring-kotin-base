import { useNavigate, useParams } from 'react-router-dom'
import { Box, Flex, HStack, Text, VStack } from '@seed-design/react'
import {
  ActionButton,
  Callout,
  ProgressCircle,
} from '@base/design-system'
import { usePostQuery } from '../queries'

function formatDate(value: string | null) {
  if (!value) return null
  return new Date(value).toLocaleString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function PostDetailPage() {
  const navigate = useNavigate()
  const { id: idParam } = useParams()
  const id = Number(idParam)

  const { data: post, error, isLoading } = usePostQuery(id)

  if (!Number.isFinite(id) || id <= 0) {
    return <Callout tone="critical" description="잘못된 글 ID입니다." />
  }

  if (isLoading) {
    return (
      <Flex justify="center" p="x6">
        <ProgressCircle size="24" tone="brand" aria-label="글을 불러오는 중" />
      </Flex>
    )
  }

  if (error || !post) {
    return (
      <VStack gap="x4">
        <Callout tone="critical" description={error?.message ?? '글을 찾을 수 없습니다.'} />
        <ActionButton variant="neutralWeak" onClick={() => navigate('/posts')}>
          목록으로
        </ActionButton>
      </VStack>
    )
  }

  const publishedLabel = formatDate(post.publishedAt)
  const updatedLabel = formatDate(post.updatedAt)

  return (
    <VStack gap="x6">
      <Flex align="flex-start" justify="space-between" gap="x4" flexWrap="wrap">
        <VStack gap="x2">
          <Text as="h2" textStyle="t9Bold">
            {post.title}
          </Text>
          <HStack gap="x3" flexWrap="wrap">
            {publishedLabel && (
              <Text textStyle="t3Regular" color="fg.neutralSubtle">
                게시 {publishedLabel}
              </Text>
            )}
            {updatedLabel && (
              <Text textStyle="t3Regular" color="fg.neutralSubtle">
                수정 {updatedLabel}
              </Text>
            )}
          </HStack>
        </VStack>
        <HStack gap="x2" flexWrap="wrap">
          <ActionButton variant="neutralWeak" onClick={() => navigate('/posts')}>
            목록
          </ActionButton>
          <ActionButton variant="brandSolid" onClick={() => navigate(`/posts/${post.id}/edit`)}>
            수정
          </ActionButton>
        </HStack>
      </Flex>

      <Box
        bg="bg.layerDefault"
        borderWidth={1}
        borderColor="stroke.neutralMuted"
        borderRadius="r3"
        p="x6"
      >
        <Text as="p" textStyle="t5Regular" color="fg.neutral" style={{ whiteSpace: 'pre-wrap' }}>
          {post.content}
        </Text>
      </Box>
    </VStack>
  )
}
