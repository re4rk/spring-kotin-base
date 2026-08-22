import styled from '@emotion/styled'
import type { ReactNode } from 'react'
import { useNavigate, useLocation, Outlet } from 'react-router-dom'
import { Box, Flex, Text } from '@seed-design/react'
import { ActionButton } from 'seed-design/ui/action-button'
import { useAuthStore } from '../../auth/store'

/** 가로 스크롤은 유지하되 스크롤바만 감춘다. SEED style prop으로 표현할 수 없는 부분. */
const TabBar = styled.nav({
  display: 'flex',
  alignItems: 'stretch',
  height: '56px',
  overflowX: 'auto',
  WebkitOverflowScrolling: 'touch',
  scrollbarWidth: 'none',
  '&::-webkit-scrollbar': {
    display: 'none',
  },
})

interface TabProps {
  active?: boolean
  onClick: () => void
  children: ReactNode
}

function Tab({ active = false, onClick, children }: TabProps) {
  return (
    <Flex asChild direction="column" justifyContent="space-between" flexShrink={0}>
      <button type="button" onClick={onClick}>
        <Flex flexGrow={1} alignItems="center" px={{ base: 'x3', md: 'x4' }}>
          <Text
            textStyle={active ? 't4Bold' : 't4Medium'}
            color={active ? 'fg.brand' : 'fg.neutralMuted'}
            whiteSpace="nowrap"
          >
            {children}
          </Text>
        </Flex>
        <Box height="2px" bg={active ? 'bg.brandSolid' : 'bg.transparent'} />
      </button>
    </Flex>
  )
}

export function AdminLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const logout = useAuthStore((s) => s.logout)

  const isUsers = location.pathname.startsWith('/admin/users')
  const isDesignSystem = location.pathname.startsWith('/admin/design-system')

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
        px={{ base: 'x4', md: 'x6' }}
        gap={{ base: 'x3', md: 'x6' }}
        alignItems="center"
        justifyContent="space-between"
      >
        <Flex
          flexGrow={1}
          minWidth="0"
          alignItems="center"
          gap={{ base: 'x3', md: 'x6' }}
        >
          <Flex
            width="x8"
            height="x8"
            borderRadius="r2"
            bg="bg.brandSolid"
            alignItems="center"
            justifyContent="center"
            flexShrink={0}
          >
            <Text textStyle="t4Bold" color="fg.brandContrast">B</Text>
          </Flex>
          <TabBar>
            <Tab onClick={() => navigate('/dashboard')}>대시보드</Tab>
            <Tab active={isUsers} onClick={() => navigate('/admin/users')}>
              유저 관리
            </Tab>
            <Tab active={isDesignSystem} onClick={() => navigate('/admin/design-system')}>
              디자인시스템
            </Tab>
          </TabBar>
        </Flex>
        <ActionButton variant="ghost" size="small" onClick={handleLogout}>
          로그아웃
        </ActionButton>
      </Flex>

      {isDesignSystem ? <Outlet /> : (
        <Box as="main" maxWidth="960px" mx="auto" p={{ base: 'x4', md: 'x8' }}>
          <Outlet />
        </Box>
      )}
    </Box>
  )
}
