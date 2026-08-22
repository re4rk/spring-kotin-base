import type { ReactNode } from 'react'
import { Box, HStack, Text, VStack, type HStackProps } from '@seed-design/react'
import { SectionHeader } from './SectionHeader.tsx'

/** 문서 페이지 전체 골격: 제목 + 설명 + 섹션 목록 */
export function DemoPage({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <VStack gap="x6">
      <VStack gap="x1">
        <Text as="h2" textStyle="t9Bold" color="fg.neutral">
          {title}
        </Text>
        <Text as="p" textStyle="t5Regular" color="fg.neutralMuted">
          {description}
        </Text>
      </VStack>
      {children}
    </VStack>
  )
}

/** 하나의 데모 모음을 담는 카드 */
export function DemoSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Box
      as="section"
      bg="bg.layerDefault"
      borderWidth={1}
      borderColor="stroke.neutralMuted"
      borderRadius="r3"
      p="x6"
    >
      <VStack gap="x5">
        <SectionHeader>{title}</SectionHeader>
        {children}
      </VStack>
    </Box>
  )
}

/** 카드 안에서 하위 데모를 라벨과 함께 구분 */
export function DemoGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <VStack gap="x3">
      <Text textStyle="t3Bold" color="fg.neutralSubtle">
        {label}
      </Text>
      {children}
    </VStack>
  )
}

/** 데모를 가로로 나열하고 좁은 화면에서는 줄바꿈 */
export function DemoRow({ children, ...otherProps }: HStackProps) {
  return (
    <HStack gap="x3" flexWrap alignItems="center" {...otherProps}>
      {children}
    </HStack>
  )
}

/**
 * 컨테이너 너비에 따라 열 개수가 줄어드는 그리드.
 * `min()`으로 최소 열 너비를 제한해 미디어 쿼리 없이 좁은 화면에서도 넘치지 않는다.
 */
export function DemoGrid({ children }: { children: ReactNode }) {
  return (
    <Box
      display="grid"
      gap="x4"
      style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))' }}
    >
      {children}
    </Box>
  )
}

/** 폼 컨트롤처럼 너무 넓어지면 안 되는 데모용 래퍼 */
export function ConstrainedWidth({ children }: { children: ReactNode }) {
  return (
    <Box width="full" maxWidth="480px">
      {children}
    </Box>
  )
}
