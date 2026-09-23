import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import type { PostResponse } from '@base/api'
import { Badge, Box, Flex, Text, VStack } from '@seed-design/react'
import {
  ActionButton,
  Callout,
  ProgressCircle,
} from '@base/design-system'
import { usePostsInfiniteQuery } from '../queries'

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

function excerpt(content: string, maxLength = 120) {
  const trimmed = content.trim()
  if (trimmed.length <= maxLength) return trimmed
  return `${trimmed.slice(0, maxLength)}…`
}

function PostItem({ post, onClick }: { post: PostResponse; onClick: () => void }) {
  const publishedLabel = formatDate(post.publishedAt)

  return (
    <Box
      asChild
      bg="bg.layerDefault"
      borderWidth={1}
      borderColor="stroke.neutralMuted"
      borderRadius="r3"
      p="x4"
      height="full"
    >
      <button type="button" onClick={onClick}>
        <VStack gap="x3" alignItems="stretch">
          <Flex align="flex-start" justify="space-between" gap="x2">
            <Text as="h4" textStyle="t6Bold">
              {post.title}
            </Text>
            <Badge tone="positive" variant="weak">
              게시됨
            </Badge>
          </Flex>

          <Text as="p" textStyle="t4Regular" color="fg.neutralMuted">
            {excerpt(post.content)}
          </Text>

          <Flex flexWrap="wrap" gap="x2">
            {publishedLabel && (
              <Text textStyle="t2Regular" color="fg.neutralSubtle">
                {publishedLabel}
              </Text>
            )}
            <Text textStyle="t2Regular" color="fg.neutralSubtle">
              ID {post.id}
            </Text>
          </Flex>
        </VStack>
      </button>
    </Box>
  )
}

export function PostListPage() {
  const navigate = useNavigate()
  const sentinelRef = useRef<HTMLDivElement>(null)
  const {
    data,
    error,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = usePostsInfiniteQuery()

  const posts = data?.pages.flatMap((page) => page.content) ?? []
  const totalCount = data?.pages[0]?.totalElements

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel || !hasNextPage || isFetchingNextPage) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          fetchNextPage()
        }
      },
      { rootMargin: '240px' },
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [fetchNextPage, hasNextPage, isFetchingNextPage, posts.length])

  return (
    <VStack gap="x6">
      <Flex align="flex-start" justify="space-between" gap="x4" flexWrap="wrap">
        <VStack gap="x1">
          <Text as="h2" textStyle="t9Bold">
            블로그
          </Text>
          <Text as="p" textStyle="t4Regular" color="fg.neutralMuted">
            {totalCount != null
              ? `게시된 글 ${totalCount.toLocaleString('ko-KR')}개`
              : '게시된 글을 불러옵니다.'}
          </Text>
        </VStack>
        <ActionButton variant="brandSolid" onClick={() => navigate('/posts/new')}>
          글 작성
        </ActionButton>
      </Flex>

      {error && <Callout tone="critical" description={error.message} />}

      {isLoading && (
        <Flex justify="center" p="x6">
          <ProgressCircle size="24" tone="brand" aria-label="글 목록을 불러오는 중" />
        </Flex>
      )}

      {!isLoading && posts.length === 0 && (
        <VStack
          gap="x3"
          alignItems="center"
          bg="bg.layerDefault"
          borderWidth={1}
          borderColor="stroke.neutralMuted"
          borderRadius="r3"
          p="x6"
        >
          <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">
            아직 게시된 글이 없습니다.
          </Text>
          <ActionButton variant="brandSolid" onClick={() => navigate('/posts/new')}>
            첫 글 작성하기
          </ActionButton>
        </VStack>
      )}

      {posts.length > 0 && (
        <Box
          display="grid"
          gap="x4"
          style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}
        >
          {posts.map((post) => (
            <PostItem key={post.id} post={post} onClick={() => navigate(`/posts/${post.id}`)} />
          ))}
        </Box>
      )}

      <Box ref={sentinelRef} height="1px" />

      {isFetchingNextPage && (
        <Flex justify="center" p="x6">
          <ProgressCircle size="24" tone="brand" aria-label="다음 글을 불러오는 중" />
        </Flex>
      )}

      {!isLoading && !hasNextPage && posts.length > 0 && (
        <Text as="p" textStyle="t4Regular" color="fg.neutralSubtle" align="center">
          모든 글을 불러왔습니다.
        </Text>
      )}
    </VStack>
  )
}
