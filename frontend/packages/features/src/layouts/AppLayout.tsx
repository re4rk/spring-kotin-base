import { Outlet, useNavigate } from 'react-router-dom'
import { Box, Flex, HStack, Text } from '@seed-design/react'
import { ActionButton } from 'seed-design/ui/action-button'
import { useAuthStore } from '../auth/store'

export function AppLayout() {
  const navigate = useNavigate()
  const logout = useAuthStore((s) => s.logout)

  const handleLogout = () => {
    logout()
    navigate('/auth/login')
  }

  return (
    <Box minHeight="100svh" bg="bg.layerBasement">
      <Flex
        as="header"
        bg="bg.layerDefault"
        borderBottomWidth={1}
        borderColor="stroke.neutralMuted"
        px="x6"
        gap="x6"
        minHeight="56px"
        alignItems="center"
        justifyContent="space-between"
      >
        <HStack gap="x3" alignItems="center">
          <Flex
            asChild
            width="x8"
            height="x8"
            borderRadius="r2"
            bg="bg.brandSolid"
            alignItems="center"
            justifyContent="center"
            flexShrink={0}
          >
            <button type="button" onClick={() => navigate('/dashboard')} aria-label="대시보드로 이동">
              <Text textStyle="t4Bold" color="fg.brandContrast">B</Text>
            </button>
          </Flex>
          <Text textStyle="t5Regular" color="fg.neutral">Base</Text>
        </HStack>
        <ActionButton variant="ghost" size="small" onClick={handleLogout}>
          로그아웃
        </ActionButton>
      </Flex>
      <Box as="main" maxWidth="960px" mx="auto" p="x8">
        <Outlet />
      </Box>
    </Box>
  )
}
