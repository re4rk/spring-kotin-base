import { HStack, Text, VStack } from '@seed-design/react'
import type { TextProps } from '@seed-design/react'
import { DemoPage, DemoSection } from '../components/DemoLayout.tsx'

type TextStyle = NonNullable<TextProps['textStyle']>

const SAMPLE = '앞으로 나아갈 용기'

const SCALE: { textStyle: TextStyle; note: string }[] = [
  { textStyle: 'screenTitle', note: '화면 제목' },
  { textStyle: 't10Bold', note: '26px' },
  { textStyle: 't9Bold', note: '24px' },
  { textStyle: 't8Bold', note: '22px' },
  { textStyle: 't7Bold', note: '20px' },
  { textStyle: 't6Bold', note: '18px' },
  { textStyle: 't5Regular', note: '16px · 기본 본문' },
  { textStyle: 't4Regular', note: '14px' },
  { textStyle: 't3Regular', note: '13px' },
  { textStyle: 't2Regular', note: '12px' },
  { textStyle: 't1Regular', note: '11px' },
]

const WEIGHTS: TextStyle[] = ['t5Regular', 't5Medium', 't5Bold']

const ARTICLE: { textStyle: TextStyle; sample: string }[] = [
  {
    textStyle: 'articleBody',
    sample: '게시물이나 콘텐츠 중심 섹션의 본문 텍스트에 사용합니다.',
  },
  {
    textStyle: 'articleNote',
    sample: '주석, 참고 사항, 상세 리스트 등 부가 정보에 사용합니다.',
  },
]

const COLORS: { color: NonNullable<TextProps['color']>; note: string }[] = [
  { color: 'fg.neutral', note: '기본 텍스트' },
  { color: 'fg.neutralMuted', note: '보조 텍스트' },
  { color: 'fg.neutralSubtle', note: '설명 텍스트' },
  { color: 'fg.disabled', note: '비활성 텍스트' },
  { color: 'fg.brand', note: '강조 텍스트' },
  { color: 'fg.critical', note: '에러 텍스트' },
  { color: 'fg.positive', note: '성공 텍스트' },
  { color: 'fg.warning', note: '경고 텍스트' },
]

export function TypographyPage() {
  return (
    <DemoPage title="Typography" description="SEED Text의 textStyle 스케일과 색상 토큰입니다.">
      <DemoSection title="Scale">
        <VStack gap="x5">
          {SCALE.map(({ textStyle, note }) => (
            <VStack key={textStyle} gap="x1">
              <HStack gap="x2" alignItems="center">
                <Text textStyle="t2Bold" color="fg.neutralSubtle">
                  {textStyle}
                </Text>
                <Text textStyle="t2Regular" color="fg.disabled">
                  {note}
                </Text>
              </HStack>
              <Text textStyle={textStyle} color="fg.neutral">
                {SAMPLE}
              </Text>
            </VStack>
          ))}
        </VStack>
      </DemoSection>

      <DemoSection title="Weight">
        <VStack gap="x4">
          {WEIGHTS.map((textStyle) => (
            <VStack key={textStyle} gap="x1">
              <Text textStyle="t2Bold" color="fg.neutralSubtle">
                {textStyle}
              </Text>
              <Text textStyle={textStyle} color="fg.neutral">
                {SAMPLE}
              </Text>
            </VStack>
          ))}
        </VStack>
      </DemoSection>

      <DemoSection title="Article">
        <VStack gap="x4">
          {ARTICLE.map(({ textStyle, sample }) => (
            <VStack key={textStyle} gap="x1">
              <Text textStyle="t2Bold" color="fg.neutralSubtle">
                {textStyle}
              </Text>
              <Text as="p" textStyle={textStyle} color="fg.neutral">
                {sample}
              </Text>
            </VStack>
          ))}
        </VStack>
      </DemoSection>

      <DemoSection title="Color">
        <VStack gap="x3">
          {COLORS.map(({ color, note }) => (
            <Text key={color} textStyle="t5Regular" color={color}>
              {color} · {note}
            </Text>
          ))}
        </VStack>
      </DemoSection>
    </DemoPage>
  )
}
