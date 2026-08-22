import { Text, VStack } from '@seed-design/react'
import { ButtonChip, ChipLabel } from 'seed-design/ui/chip'
import { TabsContent, TabsList, TabsRoot, TabsTrigger } from 'seed-design/ui/tabs'
import { DemoGroup, DemoPage, DemoRow, DemoSection } from '../components/DemoLayout.tsx'

const CHIP_FILTERS = ['전체', '진행 중', '보류', '완료']

export function NavigationPage() {
  return (
    <DemoPage title="Navigation" description="콘텐츠 탐색을 위한 SEED Tabs입니다.">
      <DemoSection title="Tabs — 기본">
        <TabsRoot defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">개요</TabsTrigger>
            <TabsTrigger value="details">상세 정보</TabsTrigger>
            <TabsTrigger value="history">변경 이력</TabsTrigger>
            <TabsTrigger value="settings" disabled>
              설정
            </TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            <VStack gap="x2" py="x4">
              <Text textStyle="t4Regular" color="fg.neutral">
                개요 패널 내용입니다.
              </Text>
              <Text textStyle="t3Regular" color="fg.neutralMuted">
                탭을 클릭해 콘텐츠를 전환하세요.
              </Text>
            </VStack>
          </TabsContent>
          <TabsContent value="details">
            <VStack py="x4">
              <Text textStyle="t4Regular" color="fg.neutral">
                상세 정보 패널입니다.
              </Text>
            </VStack>
          </TabsContent>
          <TabsContent value="history">
            <VStack py="x4">
              <Text textStyle="t4Regular" color="fg.neutral">
                변경 이력 패널입니다.
              </Text>
            </VStack>
          </TabsContent>
        </TabsRoot>
      </DemoSection>

      <DemoSection title="Tabs — Small size + 알림 배지">
        <TabsRoot defaultValue="all" size="small">
          <TabsList>
            <TabsTrigger value="all">전체</TabsTrigger>
            <TabsTrigger value="pending" notification>
              처리 대기
            </TabsTrigger>
            <TabsTrigger value="done">완료</TabsTrigger>
          </TabsList>
          <TabsContent value="all">
            <VStack py="x4">
              <Text textStyle="t4Regular" color="fg.neutral">
                전체 항목 목록입니다.
              </Text>
            </VStack>
          </TabsContent>
          <TabsContent value="pending">
            <VStack gap="x2" py="x4">
              <Text textStyle="t4Regular" color="fg.neutral">
                처리 대기 중인 항목이 있습니다.
              </Text>
              <Text textStyle="t3Regular" color="fg.neutralMuted">
                trigger에 `notification`을 주면 알림 배지가 표시됩니다.
              </Text>
            </VStack>
          </TabsContent>
          <TabsContent value="done">
            <VStack py="x4">
              <Text textStyle="t4Regular" color="fg.neutral">
                완료된 항목 목록입니다.
              </Text>
            </VStack>
          </TabsContent>
        </TabsRoot>
      </DemoSection>

      <DemoSection title="Chip — 필터">
        <VStack gap="x5">
          <DemoGroup label="Variants">
            <DemoRow gap="x2">
              <ButtonChip variant="solid">
                <ChipLabel>Solid</ChipLabel>
              </ButtonChip>
              <ButtonChip variant="outlineStrong">
                <ChipLabel>Outline Strong</ChipLabel>
              </ButtonChip>
              <ButtonChip variant="outlineWeak">
                <ChipLabel>Outline Weak</ChipLabel>
              </ButtonChip>
            </DemoRow>
          </DemoGroup>
          <DemoGroup label="Sizes">
            <DemoRow gap="x2">
              <ButtonChip size="small">
                <ChipLabel>Small</ChipLabel>
              </ButtonChip>
              <ButtonChip size="medium">
                <ChipLabel>Medium</ChipLabel>
              </ButtonChip>
              <ButtonChip size="large">
                <ChipLabel>Large</ChipLabel>
              </ButtonChip>
            </DemoRow>
          </DemoGroup>
          <DemoGroup label="필터 목록">
            <DemoRow gap="x2">
              {CHIP_FILTERS.map((filter) => (
                <ButtonChip key={filter} variant="outlineWeak">
                  <ChipLabel>{filter}</ChipLabel>
                </ButtonChip>
              ))}
            </DemoRow>
          </DemoGroup>
        </VStack>
      </DemoSection>
    </DemoPage>
  )
}
