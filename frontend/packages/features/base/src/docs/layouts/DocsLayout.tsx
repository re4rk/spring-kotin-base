import styled from '@emotion/styled'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Box, Text, VStack } from '@seed-design/react'
import { vars } from '@seed-design/css/vars'

const { $color, $dimension, $fontSize, $fontWeight, $radius } = vars

const SIDEBAR_WIDTH = '220px'

const NAV = [
  {
    group: 'Foundation',
    items: [
      { path: '/design-system/typography', label: 'Typography' },
      { path: '/design-system/colors', label: 'Colors' },
    ],
  },
  {
    group: 'Components',
    items: [
      { path: '/design-system/buttons', label: 'Action Button' },
      { path: '/design-system/form', label: 'Form Controls' },
      { path: '/design-system/feedback', label: 'Feedback' },
      { path: '/design-system/overlay', label: 'Dialog & Snackbar' },
      { path: '/design-system/navigation', label: 'Navigation' },
    ],
  },
]

const BackButton = styled.button({
  display: 'flex',
  alignItems: 'center',
  gap: $dimension.x1,
  margin: `${$dimension.x3} ${$dimension.x3} 0`,
  padding: `${$dimension.x2} ${$dimension.x3}`,
  border: 'none',
  borderRadius: $radius.r2,
  background: 'none',
  fontSize: $fontSize.t4,
  color: $color.fg.neutralMuted,
  cursor: 'pointer',
  transition: 'background 120ms, color 120ms',
  '&:hover': {
    background: $color.bg.neutralWeak,
    color: $color.fg.neutral,
  },
})

const StyledNavLink = styled(NavLink)({
  display: 'block',
  margin: `0 ${$dimension.x2}`,
  padding: `${$dimension.x2} ${$dimension.x4}`,
  borderRadius: $radius.r2,
  fontSize: $fontSize.t4,
  fontWeight: $fontWeight.medium,
  color: $color.fg.neutralMuted,
  textDecoration: 'none',
  transition: 'background 120ms, color 120ms',
  '&:hover': {
    background: $color.bg.neutralWeak,
    color: $color.fg.neutral,
  },
  '&[aria-current="page"]': {
    background: $color.bg.brandWeak,
    color: $color.fg.brand,
    fontWeight: $fontWeight.bold,
  },
})

export function DocsLayout() {
  const navigate = useNavigate()

  return (
    <Box display="flex" minHeight="100svh" bg="bg.layerBasement">
      <Box
        as="nav"
        aria-label="디자인 시스템 사이드바"
        position="fixed"
        top={0}
        left={0}
        bottom={0}
        width={SIDEBAR_WIDTH}
        display="flex"
        flexDirection="column"
        overflowY="auto"
        py="x6"
        bg="bg.layerDefault"
        borderRightWidth={1}
        borderColor="stroke.neutralMuted"
      >
        <Box px="x5" pb="x6" mb="x2" borderBottomWidth={1} borderColor="stroke.neutralMuted">
          <VStack gap="x0_5">
            <Text as="p" textStyle="t5Bold" color="fg.neutral">
              SEED Design
            </Text>
            <Text as="p" textStyle="t2Regular" color="fg.neutralSubtle">
              Showcase
            </Text>
          </VStack>
        </Box>

        <BackButton type="button" onClick={() => navigate('/dashboard')}>
          ← 대시보드
        </BackButton>

        {NAV.map(({ group, items }) => (
          <Box key={group} py="x3">
            <Box px="x5" pb="x2">
              <Text as="p" textStyle="t2Bold" color="fg.neutralSubtle">
                {group}
              </Text>
            </Box>
            {items.map(({ path, label }) => (
              <StyledNavLink key={path} to={path} end>
                {label}
              </StyledNavLink>
            ))}
          </Box>
        ))}
      </Box>

      <Box as="main" flexGrow={1} maxWidth="1080px" ml={SIDEBAR_WIDTH} px="x8" py="x10">
        <Outlet />
      </Box>
    </Box>
  )
}
