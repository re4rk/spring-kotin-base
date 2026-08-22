import { Badge, HStack, Skeleton, Text, VStack } from '@seed-design/react'
import { Avatar } from 'seed-design/ui/avatar'
import { Callout } from 'seed-design/ui/callout'
import { ProgressCircle } from 'seed-design/ui/progress-circle'
import { DemoGroup, DemoPage, DemoRow, DemoSection } from '../components/DemoLayout.tsx'

const BADGE_TONES = ['neutral', 'brand', 'informative', 'positive', 'warning', 'critical'] as const

export function FeedbackPage() {
  return (
    <DemoPage title="Feedback" description="상태와 피드백을 전달하는 SEED 컴포넌트입니다.">
      <DemoSection title="Callout">
        <VStack gap="x3">
          <Callout tone="neutral" title="안내" description="배포가 진행 중입니다. 잠시 후 다시 시도해 주세요." />
          <Callout tone="informative" title="정보" description="새로운 기능이 추가되었습니다." />
          <Callout tone="positive" title="완료" description="변경 사항이 저장되었습니다." />
          <Callout
            tone="warning"
            title="주의"
            description="저장하지 않은 내용이 있습니다. 페이지를 떠나면 사라집니다."
          />
          <Callout tone="critical" title="오류" description="요청을 처리할 수 없습니다." />
          <Callout
            tone="informative"
            description="링크가 있는 Callout입니다."
            linkProps={{ children: '자세히 보기' }}
          />
        </VStack>
      </DemoSection>

      <DemoSection title="ProgressCircle">
        <VStack gap="x5">
          <DemoGroup label="Sizes">
            <DemoRow gap="x5">
              <VStack gap="x2" alignItems="center">
                <ProgressCircle size="24" value={60} />
                <Text textStyle="t2Regular" color="fg.neutralSubtle">
                  24
                </Text>
              </VStack>
              <VStack gap="x2" alignItems="center">
                <ProgressCircle size="40" value={60} />
                <Text textStyle="t2Regular" color="fg.neutralSubtle">
                  40
                </Text>
              </VStack>
            </DemoRow>
          </DemoGroup>
          <DemoGroup label="Tones">
            <DemoRow gap="x5">
              <ProgressCircle size="40" tone="neutral" value={40} />
              <ProgressCircle size="40" tone="brand" value={75} />
            </DemoRow>
          </DemoGroup>
          <DemoGroup label="Indeterminate">
            <DemoRow gap="x5">
              <ProgressCircle size="24" />
              <ProgressCircle size="40" tone="brand" />
            </DemoRow>
          </DemoGroup>
        </VStack>
      </DemoSection>

      <DemoSection title="Badge">
        <VStack gap="x5">
          <DemoGroup label="Solid">
            <DemoRow gap="x2">
              {BADGE_TONES.map((tone) => (
                <Badge key={tone} variant="solid" tone={tone}>
                  {tone}
                </Badge>
              ))}
            </DemoRow>
          </DemoGroup>
          <DemoGroup label="Weak">
            <DemoRow gap="x2">
              {BADGE_TONES.map((tone) => (
                <Badge key={tone} variant="weak" tone={tone}>
                  {tone}
                </Badge>
              ))}
            </DemoRow>
          </DemoGroup>
          <DemoGroup label="Outline">
            <DemoRow gap="x2">
              {BADGE_TONES.map((tone) => (
                <Badge key={tone} variant="outline" tone={tone}>
                  {tone}
                </Badge>
              ))}
            </DemoRow>
          </DemoGroup>
          <DemoGroup label="Sizes">
            <DemoRow gap="x2">
              <Badge size="medium">Medium</Badge>
              <Badge size="large">Large</Badge>
            </DemoRow>
          </DemoGroup>
        </VStack>
      </DemoSection>

      <DemoSection title="Skeleton">
        <VStack gap="x5">
          <DemoGroup label="Text">
            <VStack gap="x2">
              <Skeleton radius="8" height="x4" />
              <Skeleton radius="8" height="x4" />
              <Skeleton radius="8" height="x4" width="60%" />
            </VStack>
          </DemoGroup>
          <DemoGroup label="List item">
            <HStack gap="x3" alignItems="center">
              <Skeleton radius="full" width="x10" height="x10" />
              <VStack gap="x2" flexGrow={1}>
                <Skeleton radius="8" height="x4" width="40%" />
                <Skeleton radius="8" height="x4" />
              </VStack>
            </HStack>
          </DemoGroup>
          <DemoGroup label="Thumbnail">
            <Skeleton radius="16" height="x16" />
          </DemoGroup>
          <DemoGroup label="Magic tone">
            <Skeleton radius="8" tone="magic" height="x4" />
          </DemoGroup>
        </VStack>
      </DemoSection>

      <DemoSection title="Avatar">
        <VStack gap="x5">
          <DemoGroup label="Sizes">
            <DemoRow gap="x3">
              <Avatar size="24" fallback="김" />
              <Avatar size="36" fallback="이" />
              <Avatar size="48" fallback="박" />
              <Avatar size="64" fallback="최" />
              <Avatar size="80" fallback="정" />
            </DemoRow>
          </DemoGroup>
          <DemoGroup label="Fallback">
            <DemoRow gap="x3">
              <Avatar size="48" fallback="LJ" alt="Logan Jo" />
              <Avatar size="48" fallback="AD" alt="Admin" />
              <Avatar size="48" />
            </DemoRow>
          </DemoGroup>
        </VStack>
      </DemoSection>
    </DemoPage>
  )
}
