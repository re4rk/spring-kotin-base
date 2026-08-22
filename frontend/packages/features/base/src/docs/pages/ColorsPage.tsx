import { Box, Text, VStack } from '@seed-design/react'
import type { ScopedColorBg, ScopedColorFg, ScopedColorStroke } from '@seed-design/css/vars'
import { DemoPage, DemoRow, DemoSection } from '../components/DemoLayout.tsx'

const BG_TOKENS: ScopedColorBg[] = [
  'bg.layerBasement',
  'bg.layerDefault',
  'bg.layerFloating',
  'bg.neutralWeak',
  'bg.neutralSolid',
  'bg.neutralInverted',
  'bg.brandWeak',
  'bg.brandSolid',
  'bg.criticalWeak',
  'bg.criticalSolid',
  'bg.warningWeak',
  'bg.warningSolid',
  'bg.positiveWeak',
  'bg.positiveSolid',
  'bg.informativeWeak',
  'bg.informativeSolid',
  'bg.disabled',
]

const FG_TOKENS: ScopedColorFg[] = [
  'fg.neutral',
  'fg.neutralMuted',
  'fg.neutralSubtle',
  'fg.brand',
  'fg.critical',
  'fg.warning',
  'fg.positive',
  'fg.informative',
  'fg.placeholder',
  'fg.disabled',
]

const STROKE_TOKENS: ScopedColorStroke[] = [
  'stroke.neutralSubtle',
  'stroke.neutralMuted',
  'stroke.neutralWeak',
  'stroke.neutralSolid',
  'stroke.brandSolid',
  'stroke.criticalSolid',
  'stroke.warningSolid',
  'stroke.positiveSolid',
  'stroke.informativeSolid',
]

function TokenLabel({ children }: { children: string }) {
  return (
    <Text textStyle="t1Regular" color="fg.neutralMuted" align="center">
      {children}
    </Text>
  )
}

export function ColorsPage() {
  return (
    <DemoPage title="Colors" description="SEED Design의 시맨틱 색상 토큰입니다.">
      <DemoSection title="Background">
        <DemoRow gap="x4" alignItems="flex-start">
          {BG_TOKENS.map((token) => (
            <VStack key={token} gap="x2" alignItems="center" width="x16">
              <Box
                bg={token}
                width="x12"
                height="x12"
                borderRadius="r2"
                borderWidth={1}
                borderColor="stroke.neutralMuted"
              />
              <TokenLabel>{token.replace('bg.', '')}</TokenLabel>
            </VStack>
          ))}
        </DemoRow>
      </DemoSection>

      <DemoSection title="Foreground">
        <VStack gap="x3">
          {FG_TOKENS.map((token) => (
            <Text key={token} textStyle="t5Medium" color={token}>
              {token}
            </Text>
          ))}
        </VStack>
      </DemoSection>

      <DemoSection title="Stroke">
        <DemoRow gap="x4" alignItems="flex-start">
          {STROKE_TOKENS.map((token) => (
            <VStack key={token} gap="x2" alignItems="center" width="x16">
              <Box
                bg="bg.layerDefault"
                width="x12"
                height="x12"
                borderRadius="r2"
                borderWidth={1}
                borderColor={token}
              />
              <TokenLabel>{token.replace('stroke.', '')}</TokenLabel>
            </VStack>
          ))}
        </DemoRow>
      </DemoSection>
    </DemoPage>
  )
}
