import { useState } from 'react'
import { Text, VStack } from '@seed-design/react'
import { ActionButton } from '@base/design-system'
import {
  DialogAction,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogRoot,
} from '@base/design-system'
import {
  Snackbar,
  useSnackbarAdapter,
} from '@base/design-system'
import type { SnackbarProps } from '@base/design-system'
import { DemoGroup, DemoPage, DemoRow, DemoSection } from '../components/DemoLayout.tsx'

function DialogSection() {
  const [noticeOpen, setNoticeOpen] = useState(false)
  const [largeOpen, setLargeOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)

  return (
    <DemoSection title="Dialog">
      <VStack gap="x5">
        <DemoGroup label="Sizes">
          <DemoRow>
            <ActionButton variant="neutralWeak" size="small" onClick={() => setNoticeOpen(true)}>
              Medium
            </ActionButton>
            <ActionButton variant="neutralWeak" size="small" onClick={() => setLargeOpen(true)}>
              Large
            </ActionButton>
          </DemoRow>
        </DemoGroup>
        <DemoGroup label="With footer actions">
          <DemoRow>
            <ActionButton variant="neutralWeak" onClick={() => setConfirmOpen(true)}>
              확인 다이얼로그
            </ActionButton>
          </DemoRow>
        </DemoGroup>
      </VStack>

      <DialogRoot open={noticeOpen} onOpenChange={setNoticeOpen}>
        <DialogContent title="공지사항" description="새로운 기능이 추가되었습니다.">
          <DialogBody>
            <Text textStyle="t4Regular" color="fg.neutral">
              기본(medium) 크기 다이얼로그입니다. 짧은 안내를 전달할 때 사용합니다.
            </Text>
          </DialogBody>
          <DialogFooter>
            <DialogAction variant="neutralWeak">닫기</DialogAction>
          </DialogFooter>
        </DialogContent>
      </DialogRoot>

      <DialogRoot open={largeOpen} onOpenChange={setLargeOpen} size="large">
        <DialogContent title="상세 내용">
          <DialogBody>
            <VStack gap="x3">
              <Text textStyle="t4Regular" color="fg.neutral">
                large 크기 다이얼로그입니다. 더 많은 내용을 표시할 때 사용합니다.
              </Text>
              <Text textStyle="t3Regular" color="fg.neutralMuted">
                본문이 길어지면 Body 영역이 스크롤됩니다.
              </Text>
            </VStack>
          </DialogBody>
          <DialogFooter>
            <DialogAction variant="neutralWeak">닫기</DialogAction>
          </DialogFooter>
        </DialogContent>
      </DialogRoot>

      <DialogRoot open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent
          title="주문 확인"
          description="결제 후 취소는 24시간 이내에만 가능합니다."
          showCloseButton={false}
        >
          <DialogBody>
            <Text textStyle="t4Regular" color="fg.neutral">
              선택한 상품을 주문하시겠습니까?
            </Text>
          </DialogBody>
          <DialogFooter>
            <DialogAction variant="neutralWeak">취소</DialogAction>
            <DialogAction variant="brandSolid">확인</DialogAction>
          </DialogFooter>
        </DialogContent>
      </DialogRoot>
    </DemoSection>
  )
}

function SnackbarSection() {
  const snackbar = useSnackbarAdapter()

  const show = (props: SnackbarProps) => {
    snackbar.create({ render: () => <Snackbar {...props} /> })
  }

  return (
    <DemoSection title="Snackbar">
      <VStack gap="x3">
        <Text textStyle="t3Regular" color="fg.neutralMuted">
          화면 하단에 알림이 표시되고 잠시 후 자동으로 사라집니다.
        </Text>
        <DemoRow>
          <ActionButton
            variant="neutralWeak"
            onClick={() => show({ message: '기본 알림 메시지입니다' })}
          >
            Default
          </ActionButton>
          <ActionButton
            variant="neutralWeak"
            onClick={() => show({ variant: 'positive', message: '저장되었습니다' })}
          >
            Positive
          </ActionButton>
          <ActionButton
            variant="neutralWeak"
            onClick={() => show({ variant: 'critical', message: '오류가 발생했습니다' })}
          >
            Critical
          </ActionButton>
          <ActionButton
            variant="neutralWeak"
            onClick={() => show({ message: '항목을 삭제했습니다', actionLabel: '되돌리기' })}
          >
            With action
          </ActionButton>
        </DemoRow>
      </VStack>
    </DemoSection>
  )
}

export function OverlayPage() {
  return (
    <DemoPage title="Dialog & Snackbar" description="오버레이로 표시되는 SEED 컴포넌트입니다.">
      <DialogSection />
      <SnackbarSection />
    </DemoPage>
  )
}
