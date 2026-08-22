import { VStack } from '@seed-design/react'
import { Checkbox } from 'seed-design/ui/checkbox'
import { RadioGroup, RadioGroupItem } from 'seed-design/ui/radio-group'
import { Switch } from 'seed-design/ui/switch'
import { TextField, TextFieldInput, TextFieldTextarea } from 'seed-design/ui/text-field'
import {
  ConstrainedWidth,
  DemoGrid,
  DemoGroup,
  DemoPage,
  DemoSection,
} from '../components/DemoLayout.tsx'

export function FormPage() {
  return (
    <DemoPage title="Form Controls" description="사용자 입력을 받는 SEED 폼 컴포넌트입니다.">
      <DemoSection title="TextField">
        <VStack gap="x5">
          <DemoGroup label="Sizes">
            <ConstrainedWidth>
              <VStack gap="x4">
                <TextField label="Medium" size="medium">
                  <TextFieldInput placeholder="기본 크기입니다" />
                </TextField>
                <TextField label="Large" size="large">
                  <TextFieldInput placeholder="큰 크기입니다" />
                </TextField>
              </VStack>
            </ConstrainedWidth>
          </DemoGroup>

          <DemoGroup label="Variants">
            <ConstrainedWidth>
              <VStack gap="x4">
                <TextField label="Outline" variant="outline">
                  <TextFieldInput placeholder="테두리가 있는 입력" />
                </TextField>
                <TextField label="Underline" variant="underline">
                  <TextFieldInput placeholder="밑줄만 있는 입력" />
                </TextField>
              </VStack>
            </ConstrainedWidth>
          </DemoGroup>

          <DemoGroup label="States">
            <DemoGrid>
              <TextField label="설명" description="회사 이메일을 사용해주세요">
                <TextFieldInput type="email" placeholder="name@example.com" />
              </TextField>
              <TextField label="에러" invalid errorMessage="올바른 형식이 아닙니다">
                <TextFieldInput type="email" placeholder="name@example.com" />
              </TextField>
              <TextField label="필수" required showRequiredIndicator>
                <TextFieldInput placeholder="반드시 입력해주세요" />
              </TextField>
              <TextField label="비활성화" disabled>
                <TextFieldInput placeholder="수정할 수 없습니다" />
              </TextField>
              <TextField label="읽기 전용" readOnly>
                <TextFieldInput placeholder="읽기만 가능합니다" />
              </TextField>
              <TextField label="글자 수 제한" maxGraphemeCount={20}>
                <TextFieldInput placeholder="20자 이내로 입력해주세요" />
              </TextField>
            </DemoGrid>
          </DemoGroup>

          <DemoGroup label="Prefix / Suffix">
            <ConstrainedWidth>
              <VStack gap="x4">
                <TextField label="금액" suffix="원">
                  <TextFieldInput inputMode="numeric" placeholder="0" />
                </TextField>
                <TextField label="사이트" prefix="https://">
                  <TextFieldInput placeholder="example.com" />
                </TextField>
              </VStack>
            </ConstrainedWidth>
          </DemoGroup>

          <DemoGroup label="Textarea">
            <ConstrainedWidth>
              <VStack gap="x4">
                <TextField label="내용" description="입력에 따라 높이가 자동으로 늘어납니다">
                  <TextFieldTextarea placeholder="내용을 입력하세요" />
                </TextField>
                <TextField label="에러" invalid errorMessage="필수 항목입니다">
                  <TextFieldTextarea placeholder="내용을 입력하세요" />
                </TextField>
              </VStack>
            </ConstrainedWidth>
          </DemoGroup>
        </VStack>
      </DemoSection>

      <DemoSection title="Checkbox / Switch / RadioGroup">
        <DemoGrid>
          <DemoGroup label="Checkbox">
            <VStack gap="x3">
              <Checkbox label="이메일 알림 수신" defaultChecked />
              <Checkbox label="SMS 알림 수신" />
              <Checkbox label="일부만 선택됨" indeterminate />
              <Checkbox label="Ghost 스타일" variant="ghost" defaultChecked />
              <Checkbox label="비활성화" disabled />
              <Checkbox label="비활성화 + 체크" disabled defaultChecked />
              <Checkbox label="약관에 동의합니다" invalid />
            </VStack>
          </DemoGroup>

          <DemoGroup label="Switch">
            <VStack gap="x3">
              <Switch label="이메일 알림" defaultChecked />
              <Switch label="SMS 알림" />
              <Switch label="작게 (16)" size="16" defaultChecked />
              <Switch label="크게 (32)" size="32" defaultChecked />
              <Switch label="비활성화" disabled />
              <Switch label="비활성화 + 켜짐" disabled defaultChecked />
            </VStack>
          </DemoGroup>

          <DemoGroup label="RadioGroup">
            <VStack gap="x5">
              <RadioGroup label="배송 방법" defaultValue="standard">
                <RadioGroupItem value="standard" label="일반 배송 (3-5일)" />
                <RadioGroupItem value="express" label="빠른 배송 (1-2일)" />
                <RadioGroupItem value="same" label="당일 배송" />
                <RadioGroupItem value="pickup" label="직접 수령" disabled />
              </RadioGroup>
              <RadioGroup label="결제 수단" invalid errorMessage="결제 수단을 선택해주세요">
                <RadioGroupItem value="card" label="카드" />
                <RadioGroupItem value="transfer" label="계좌 이체" />
              </RadioGroup>
            </VStack>
          </DemoGroup>
        </DemoGrid>
      </DemoSection>
    </DemoPage>
  )
}
