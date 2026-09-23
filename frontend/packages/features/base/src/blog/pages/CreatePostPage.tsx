import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Flex, HStack, Text, VStack } from '@seed-design/react'
import {
  ActionButton,
  Callout,
  Checkbox,
  TextField,
  TextFieldInput,
  TextFieldTextarea,
} from '@base/design-system'
import { useCreatePostMutation, usePublishPostMutation } from '../mutations'

export function CreatePostPage() {
  const navigate = useNavigate()
  const { mutate: createPost, isPending, error } = useCreatePostMutation()
  const { mutate: publishPost, isPending: isPublishing } = usePublishPostMutation()

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [publishImmediately, setPublishImmediately] = useState(false)
  const [validationError, setValidationError] = useState<string | null>(null)

  const isBusy = isPending || isPublishing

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

    createPost(
      { title: trimmedTitle, content: trimmedContent },
      {
        onSuccess: (post) => {
          if (publishImmediately) {
            publishPost(post.id, {
              onSuccess: (published) => navigate(`/posts/${published.id}`),
              onError: () =>
                navigate(`/posts/${post.id}/edit`, { state: { post } }),
            })
            return
          }
          navigate(`/posts/${post.id}/edit`, { state: { post } })
        },
      },
    )
  }

  const displayError = validationError ?? error?.message ?? null

  return (
    <VStack gap="x6">
      <VStack gap="x1">
        <Text as="h2" textStyle="t9Bold">
          글 작성
        </Text>
        <Text as="p" textStyle="t4Regular" color="fg.neutralMuted">
          새 글을 작성합니다. 저장하면 초안(DRAFT) 상태로 생성됩니다.
        </Text>
      </VStack>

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
            <TextFieldTextarea placeholder="글 내용을 입력하세요" />
          </TextField>

          <Flex align="center" gap="x2">
            <Checkbox
              checked={publishImmediately}
              onCheckedChange={(checked) => setPublishImmediately(checked === true)}
              disabled={isBusy}
              label="저장 후 바로 게시"
            />
          </Flex>

          <HStack gap="x3" justify="flex-end" flexWrap="wrap">
            <ActionButton
              type="button"
              variant="ghost"
              onClick={() => navigate('/posts')}
              disabled={isBusy}
            >
              취소
            </ActionButton>
            <ActionButton type="submit" variant="brandSolid" loading={isBusy}>
              저장
            </ActionButton>
          </HStack>
        </Box>
      </Box>
    </VStack>
  )
}
