import { Divider, Text, VStack } from '@seed-design/react'

export function SectionHeader({ children }: { children: string }) {
  return (
    <VStack gap="x2">
      <Text as="h3" textStyle="t6Bold" color="fg.neutral">
        {children}
      </Text>
      <Divider />
    </VStack>
  )
}
