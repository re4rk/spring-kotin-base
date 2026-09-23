import { useNavigate } from 'react-router-dom'
import { Box, HStack, Text, VStack } from '@seed-design/react'
import { ActionButton } from '@base/design-system'
import { useAuthStore } from '../../auth/store'

export function DashboardPage() {
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const isAdmin = user?.roles.includes('ADMIN')

  return (
    <VStack gap="x6">
      <VStack gap="x1">
        <Text as="h2" textStyle="t9Bold">
          대시보드
        </Text>
        <Text as="p" textStyle="t4Regular" color="fg.neutralMuted">
          {user ? `${user.name}님, 환영합니다.` : 'Base에 오신 것을 환영합니다.'}
        </Text>
      </VStack>

      <Box
        bg="bg.layerDefault"
        borderWidth={1}
        borderColor="stroke.neutralMuted"
        borderRadius="r3"
        p="x6"
      >
        <VStack gap="x4">
          <VStack gap="x1">
            <Text as="h4" textStyle="t7Bold">
              블로그
            </Text>
            <Text as="p" textStyle="t4Regular" color="fg.neutralMuted">
              게시된 글을 읽고 새 글을 작성할 수 있습니다.
            </Text>
          </VStack>
          <HStack gap="x3" flexWrap="wrap">
            <ActionButton variant="brandSolid" onClick={() => navigate('/posts')}>
              글 목록
            </ActionButton>
            <ActionButton variant="neutralWeak" onClick={() => navigate('/posts/new')}>
              글 작성
            </ActionButton>
          </HStack>
        </VStack>
      </Box>

      <Box
        bg="bg.layerDefault"
        borderWidth={1}
        borderColor="stroke.neutralMuted"
        borderRadius="r3"
        p="x6"
      >
        <VStack gap="x4">
          <VStack gap="x1">
            <Text as="h4" textStyle="t7Bold">
              상품
            </Text>
            <Text as="p" textStyle="t4Regular" color="fg.neutralMuted">
              상품 목록을 조회하고 새 상품을 등록할 수 있습니다.
            </Text>
          </VStack>
          <HStack gap="x3" flexWrap="wrap">
            <ActionButton variant="brandSolid" onClick={() => navigate('/products')}>
              상품 목록
            </ActionButton>
            <ActionButton variant="neutralWeak" onClick={() => navigate('/products/new')}>
              상품 등록
            </ActionButton>
          </HStack>
        </VStack>
      </Box>

      {isAdmin && (
        <Box
          bg="bg.layerDefault"
          borderWidth={1}
          borderColor="stroke.neutralMuted"
          borderRadius="r3"
          p="x6"
        >
          <VStack gap="x4">
            <VStack gap="x1">
              <Text as="h4" textStyle="t7Bold">
                Admin
              </Text>
              <Text as="p" textStyle="t4Regular" color="fg.neutralMuted">
                유저 관리와 디자인시스템 문서를 확인할 수 있습니다.
              </Text>
            </VStack>
            <ActionButton variant="brandSolid" onClick={() => navigate('/admin')}>
              Admin 페이지로 이동
            </ActionButton>
          </VStack>
        </Box>
      )}

      <Box
        bg="bg.layerDefault"
        borderWidth={1}
        borderColor="stroke.neutralMuted"
        borderRadius="r3"
        p="x6"
      >
        <Text as="p" textStyle="t4Regular" color="fg.neutralMuted">
          액세스 토큰이 localStorage에 저장됩니다. 만료 시 자동으로 갱신됩니다.
        </Text>
      </Box>
    </VStack>
  )
}
