import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Grid, HStack, Text, VStack } from '@seed-design/react'
import { ActionButton } from 'seed-design/ui/action-button'
import { Callout } from 'seed-design/ui/callout'
import { TextField, TextFieldInput, TextFieldTextarea } from 'seed-design/ui/text-field'
import { useCreateProductMutation } from '../mutations'

function emptyToUndefined(value: string): string | undefined {
  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : undefined
}

export function CreateProductPage() {
  const navigate = useNavigate()
  const { mutate: createProduct, isPending, error, isSuccess, data } = useCreateProductMutation()

  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [thumbnailUrl, setThumbnailUrl] = useState('')
  const [validationError, setValidationError] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setValidationError(null)

    const trimmedName = name.trim()
    if (!trimmedName) {
      setValidationError('상품명을 입력해 주세요.')
      return
    }

    const parsedPrice = Number(price.replace(/,/g, ''))
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0 || !Number.isInteger(parsedPrice)) {
      setValidationError('가격은 1원 이상의 정수로 입력해 주세요.')
      return
    }

    createProduct({
      name: trimmedName,
      price: parsedPrice,
      description: emptyToUndefined(description),
      category: emptyToUndefined(category),
      thumbnailUrl: emptyToUndefined(thumbnailUrl),
    })
  }

  const displayError = validationError ?? error?.message ?? null

  return (
    <VStack gap="x6">
      <VStack gap="x1">
        <Text as="h2" textStyle="t9Bold">
          상품 등록
        </Text>
        <Text as="p" textStyle="t4Regular" color="fg.neutralMuted">
          새 상품을 등록합니다. 등록 후 DRAFT 상태로 저장됩니다.
        </Text>
      </VStack>

      {isSuccess && data && (
        <Callout
          tone="positive"
          description={`「${data.name}」 상품이 등록되었습니다. (ID: ${data.id}, 상태: ${data.status})`}
        />
      )}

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
            label="상품명"
            value={name}
            onValueChange={({ value }) => setName(value)}
            required
            showRequiredIndicator
            disabled={isPending}
          >
            <TextFieldInput placeholder="예: 베이스 티셔츠" required />
          </TextField>

          <Grid columns={{ base: 1, md: 2 }} gap="x4">
            <TextField
              label="가격 (원)"
              value={price}
              onValueChange={({ value }) => setPrice(value)}
              required
              showRequiredIndicator
              disabled={isPending}
            >
              <TextFieldInput type="number" min={1} step={1} placeholder="9900" required />
            </TextField>
            <TextField
              label="카테고리"
              value={category}
              onValueChange={({ value }) => setCategory(value)}
              disabled={isPending}
            >
              <TextFieldInput placeholder="예: 의류" />
            </TextField>
          </Grid>

          <TextField
            label="설명"
            value={description}
            onValueChange={({ value }) => setDescription(value)}
            disabled={isPending}
          >
            <TextFieldTextarea placeholder="상품 설명을 입력하세요" />
          </TextField>

          <TextField
            label="썸네일 URL"
            value={thumbnailUrl}
            onValueChange={({ value }) => setThumbnailUrl(value)}
            disabled={isPending}
          >
            <TextFieldInput type="url" placeholder="https://example.com/image.jpg" />
          </TextField>

          <HStack gap="x3" justify="flex-end" flexWrap="wrap">
            <ActionButton
              type="button"
              variant="ghost"
              onClick={() => navigate('/dashboard')}
              disabled={isPending}
            >
              취소
            </ActionButton>
            <ActionButton type="submit" variant="brandSolid" loading={isPending}>
              등록
            </ActionButton>
          </HStack>
        </Box>
      </Box>
    </VStack>
  )
}
