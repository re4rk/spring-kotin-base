import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import type { ProductResponse, ProductStatus } from '@base/api'
import { Badge, Box, Flex, Text, VStack } from '@seed-design/react'
import { ActionButton } from 'seed-design/ui/action-button'
import { Callout } from 'seed-design/ui/callout'
import { ProgressCircle } from 'seed-design/ui/progress-circle'
import { useProductsInfiniteQuery } from '../queries'

const STATUS_LABEL: Record<ProductStatus, string> = {
  DRAFT: '초안',
  PENDING: '검토중',
  ON_SALE: '판매중',
  SOLD_OUT: '품절',
  DISCONTINUED: '단종',
}

const STATUS_TONE: Record<ProductStatus, 'neutral' | 'warning' | 'positive' | 'critical'> = {
  DRAFT: 'neutral',
  PENDING: 'warning',
  ON_SALE: 'positive',
  SOLD_OUT: 'critical',
  DISCONTINUED: 'neutral',
}

function formatPrice(price: number) {
  return `${price.toLocaleString('ko-KR')}원`
}

function ProductItem({ product }: { product: ProductResponse }) {
  return (
    <VStack
      gap="x3"
      height="full"
      bg="bg.layerDefault"
      borderWidth={1}
      borderColor="stroke.neutralMuted"
      borderRadius="r3"
      p="x4"
    >
      {product.thumbnailUrl ? (
        <Box
          aria-hidden
          width="full"
          borderWidth={1}
          borderColor="stroke.neutralMuted"
          borderRadius="r2"
          style={{
            aspectRatio: '16 / 10',
            background: `center / cover no-repeat url(${product.thumbnailUrl})`,
          }}
        />
      ) : (
        <Flex
          align="center"
          justify="center"
          width="full"
          bg="bg.neutralWeak"
          borderWidth={1}
          borderColor="stroke.neutralMuted"
          borderRadius="r2"
          style={{ aspectRatio: '16 / 10' }}
        >
          <Text textStyle="t4Regular" color="fg.neutralSubtle">
            이미지 없음
          </Text>
        </Flex>
      )}

      <VStack gap="x2">
        <Flex align="flex-start" justify="space-between" gap="x2">
          <Text as="h4" textStyle="t7Bold">
            {product.name}
          </Text>
          <Badge tone={STATUS_TONE[product.status]} variant="weak">
            {STATUS_LABEL[product.status]}
          </Badge>
        </Flex>

        <Text textStyle="t6Bold" color="fg.neutral">
          {formatPrice(product.price)}
        </Text>

        {product.description && (
          <Text as="p" textStyle="t4Regular" color="fg.neutralMuted">
            {product.description}
          </Text>
        )}

        <Flex flexWrap="wrap" gap="x2">
          {product.category && (
            <Text textStyle="t2Regular" color="fg.neutralSubtle">
              {product.category}
            </Text>
          )}
          <Text textStyle="t2Regular" color="fg.neutralSubtle">
            재고 {product.stock.toLocaleString('ko-KR')}
          </Text>
          <Text textStyle="t2Regular" color="fg.neutralSubtle">
            ID {product.id}
          </Text>
        </Flex>
      </VStack>
    </VStack>
  )
}

export function ProductListPage() {
  const navigate = useNavigate()
  const sentinelRef = useRef<HTMLDivElement>(null)
  const {
    data,
    error,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useProductsInfiniteQuery()

  const products = data?.pages.flatMap((page) => page.content) ?? []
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
  }, [fetchNextPage, hasNextPage, isFetchingNextPage, products.length])

  return (
    <VStack gap="x6">
      <Flex align="flex-start" justify="space-between" gap="x4" flexWrap="wrap">
        <VStack gap="x1">
          <Text as="h2" textStyle="t9Bold">
            상품 목록
          </Text>
          <Text as="p" textStyle="t4Regular" color="fg.neutralMuted">
            {totalCount != null ? `총 ${totalCount.toLocaleString('ko-KR')}개` : '등록된 상품을 불러옵니다.'}
          </Text>
        </VStack>
        <ActionButton variant="brandSolid" onClick={() => navigate('/products/new')}>
          상품 등록
        </ActionButton>
      </Flex>

      {error && <Callout tone="critical" description={error.message} />}

      {isLoading && (
        <Flex justify="center" p="x6">
          <ProgressCircle size="24" tone="brand" aria-label="상품 목록을 불러오는 중" />
        </Flex>
      )}

      {!isLoading && products.length === 0 && (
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
            등록된 상품이 없습니다.
          </Text>
          <ActionButton variant="brandSolid" onClick={() => navigate('/products/new')}>
            첫 상품 등록하기
          </ActionButton>
        </VStack>
      )}

      {products.length > 0 && (
        <Box
          display="grid"
          gap="x4"
          style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}
        >
          {products.map((product) => (
            <ProductItem key={product.id} product={product} />
          ))}
        </Box>
      )}

      <Box ref={sentinelRef} height="1px" />

      {isFetchingNextPage && (
        <Flex justify="center" p="x6">
          <ProgressCircle size="24" tone="brand" aria-label="다음 상품을 불러오는 중" />
        </Flex>
      )}

      {!isLoading && !hasNextPage && products.length > 0 && (
        <Text as="p" textStyle="t4Regular" color="fg.neutralSubtle" align="center">
          모든 상품을 불러왔습니다.
        </Text>
      )}
    </VStack>
  )
}
