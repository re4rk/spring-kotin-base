import styled from '@emotion/styled'
import { NavLink, Outlet } from 'react-router-dom'
import { Box, Flex, HStack, Text, VStack } from '@seed-design/react'

const NAV = [
  {
    group: 'Foundation',
    items: [
      { path: '/admin/design-system/typography', label: 'Typography' },
      { path: '/admin/design-system/colors', label: 'Colors' },
    ],
  },
  {
    group: 'Components',
    items: [
      { path: '/admin/design-system/buttons', label: 'Action Button' },
      { path: '/admin/design-system/form', label: 'Form Controls' },
      { path: '/admin/design-system/feedback', label: 'Feedback' },
      { path: '/admin/design-system/overlay', label: 'Dialog & Snackbar' },
      { path: '/admin/design-system/navigation', label: 'Navigation' },
    ],
  },
]

const FLAT_NAV = NAV.flatMap(({ items }) => items)

/** 가로 스크롤은 유지하되 스크롤바만 감춘다. SEED style prop으로 표현할 수 없는 부분. */
const MobileNav = styled.nav({
  overflowX: 'auto',
  WebkitOverflowScrolling: 'touch',
  scrollbarWidth: 'none',
  '&::-webkit-scrollbar': {
    display: 'none',
  },
})

const PlainNavLink = styled(NavLink)({
  display: 'block',
  textDecoration: 'none',
})

export function AdminDocsLayout() {
  return (
    <Flex
      direction={{ base: 'column', md: 'row' }}
      minHeight="calc(100svh - 57px)"
      bg="bg.layerBasement"
    >
      <Box
        display={{ base: 'block', md: 'none' }}
        bg="bg.layerDefault"
        borderBottomWidth={1}
        borderColor="stroke.neutralMuted"
      >
        <VStack gap="2px" px="x4" pt="x3" pb="x2">
          <Text textStyle="t4Bold" color="fg.neutral">SEED Design</Text>
          <Text textStyle="t2Regular" color="fg.neutralSubtle">Design System</Text>
        </VStack>
        <MobileNav aria-label="디자인 시스템 메뉴">
          <HStack gap="x2" px="x4" pb="x2" width="max-content" minWidth="full">
            {FLAT_NAV.map(({ path, label }) => (
              <PlainNavLink key={path} to={path} end>
                {({ isActive }) => (
                  <Flex
                    alignItems="center"
                    px="x3"
                    py="x2"
                    borderRadius="full"
                    flexShrink={0}
                    bg={isActive ? 'bg.brandWeak' : 'bg.neutralWeak'}
                  >
                    <Text
                      textStyle={isActive ? 't4Bold' : 't4Medium'}
                      color={isActive ? 'fg.brand' : 'fg.neutralMuted'}
                      whiteSpace="nowrap"
                    >
                      {label}
                    </Text>
                  </Flex>
                )}
              </PlainNavLink>
            ))}
          </HStack>
        </MobileNav>
      </Box>

      <Box
        as="nav"
        aria-label="디자인 시스템 사이드바"
        display={{ base: 'none', md: 'flex' }}
        flexDirection="column"
        width="220px"
        flexShrink={0}
        bg="bg.layerDefault"
        borderRightWidth={1}
        borderColor="stroke.neutralMuted"
        overflowY="auto"
        py="x6"
      >
        <Box px="x5" pb="x6" borderBottomWidth={1} borderColor="stroke.neutralMuted" mb="x2">
          <VStack gap="2px">
            <Text textStyle="t5Bold" color="fg.neutral">SEED Design</Text>
            <Text textStyle="t2Regular" color="fg.neutralSubtle">Design System</Text>
          </VStack>
        </Box>

        {NAV.map(({ group, items }) => (
          <Box key={group} py="x3">
            <Box px="x5" pb="x2">
              <Text textStyle="t2Bold" color="fg.neutralSubtle">{group.toUpperCase()}</Text>
            </Box>
            {items.map(({ path, label }) => (
              <PlainNavLink key={path} to={path} end>
                {({ isActive }) => (
                  <Box
                    mx="x2"
                    px="x5"
                    py="x2"
                    borderRadius="r2"
                    bg={isActive ? 'bg.brandWeak' : 'bg.transparent'}
                  >
                    <Text
                      textStyle={isActive ? 't4Bold' : 't4Medium'}
                      color={isActive ? 'fg.brand' : 'fg.neutralMuted'}
                    >
                      {label}
                    </Text>
                  </Box>
                )}
              </PlainNavLink>
            ))}
          </Box>
        ))}
      </Box>

      <Box
        as="main"
        flexGrow={1}
        minWidth="0"
        px={{ base: 'x4', md: 'x8' }}
        py={{ base: 'x4', md: 'x10' }}
        maxWidth={{ base: 'full', md: '1080px' }}
      >
        <Outlet />
      </Box>
    </Flex>
  )
}
