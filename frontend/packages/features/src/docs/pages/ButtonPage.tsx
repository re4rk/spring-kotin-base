import { VStack } from '@seed-design/react'
import { ActionButton } from 'seed-design/ui/action-button'
import { DemoGroup, DemoPage, DemoRow, DemoSection } from '../components/DemoLayout.tsx'

export function ButtonPage() {
  return (
    <DemoPage title="Action Button" description="사용자 액션을 트리거하는 SEED ActionButton입니다.">
      <DemoSection title="Variants">
        <DemoRow>
          <ActionButton variant="brandSolid">Brand Solid</ActionButton>
          <ActionButton variant="neutralSolid">Neutral Solid</ActionButton>
          <ActionButton variant="neutralWeak">Neutral Weak</ActionButton>
          <ActionButton variant="criticalSolid">Critical Solid</ActionButton>
          <ActionButton variant="brandOutline">Brand Outline</ActionButton>
          <ActionButton variant="neutralOutline">Neutral Outline</ActionButton>
          <ActionButton variant="ghost">Ghost</ActionButton>
        </DemoRow>
      </DemoSection>

      <DemoSection title="Sizes">
        <DemoRow>
          <ActionButton size="xsmall">XSmall</ActionButton>
          <ActionButton size="small">Small</ActionButton>
          <ActionButton size="medium">Medium</ActionButton>
          <ActionButton size="large">Large</ActionButton>
        </DemoRow>
      </DemoSection>

      <DemoSection title="States">
        <VStack gap="x5">
          <DemoGroup label="Loading">
            <DemoRow>
              <ActionButton loading>Brand Solid</ActionButton>
              <ActionButton loading variant="neutralWeak">
                Neutral Weak
              </ActionButton>
              <ActionButton loading variant="criticalSolid">
                Critical Solid
              </ActionButton>
            </DemoRow>
          </DemoGroup>
          <DemoGroup label="Disabled">
            <DemoRow>
              <ActionButton disabled>Brand Solid</ActionButton>
              <ActionButton disabled variant="neutralWeak">
                Neutral Weak
              </ActionButton>
              <ActionButton disabled variant="neutralOutline">
                Neutral Outline
              </ActionButton>
            </DemoRow>
          </DemoGroup>
        </VStack>
      </DemoSection>
    </DemoPage>
  )
}
