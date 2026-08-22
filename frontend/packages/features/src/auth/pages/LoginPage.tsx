import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Box, Flex, HStack, Text, VStack } from '@seed-design/react'
import { ActionButton } from 'seed-design/ui/action-button'
import { Callout } from 'seed-design/ui/callout'
import { TextField, TextFieldInput } from 'seed-design/ui/text-field'
import { useLoginMutation } from '../mutations'
import { useAuthStore } from '../store'

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const registered = location.state?.registered === true

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const sessionExpiredMessage = useAuthStore((s) => s.sessionExpiredMessage)
  const clearSessionExpiredMessage = useAuthStore((s) => s.clearSessionExpiredMessage)
  const { mutate: login, isPending, error } = useLoginMutation()

  useEffect(() => {
    return () => clearSessionExpiredMessage()
  }, [clearSessionExpiredMessage])

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    login({ email, password }, { onSuccess: () => navigate('/dashboard') })
  }

  return (
    <Box
      as="section"
      width="full"
      maxWidth="400px"
      bg="bg.layerDefault"
      borderWidth={1}
      borderColor="stroke.neutralMuted"
      borderRadius="r3"
      p="x8"
    >
      <VStack gap="x6">

        {/* Logo + title */}
        <VStack gap="x4">
          <Flex
            width="x12"
            height="x12"
            borderRadius="r4"
            bg="bg.brandSolid"
            alignItems="center"
            justifyContent="center"
            flexShrink={0}
          >
            <Text textStyle="t7Bold" color="fg.brandContrast">B</Text>
          </Flex>
          <VStack gap="x1">
            <Text as="h1" textStyle="t8Bold" color="fg.neutral">로그인</Text>
            <Text textStyle="t4Regular" color="fg.neutralMuted">
              Base에 오신 것을 환영합니다
            </Text>
          </VStack>
        </VStack>

        {/* Success / Error */}
        {registered && <Callout tone="positive" description="회원가입이 완료됐습니다. 로그인해주세요." />}
        {sessionExpiredMessage && <Callout tone="warning" description={sessionExpiredMessage} />}
        {error && <Callout tone="critical" description={error.message} />}

        {/* Form */}
        <VStack asChild gap="x3">
          <form onSubmit={handleSubmit}>
            <TextField label="이메일" value={email} onValueChange={(d) => setEmail(d.value)}>
              <TextFieldInput type="email" placeholder="name@company.com" autoComplete="email" />
            </TextField>
            <VStack gap="x1">
              <TextField label="비밀번호" value={password} onValueChange={(d) => setPassword(d.value)}>
                <TextFieldInput
                  type="password"
                  placeholder="비밀번호를 입력하세요"
                  autoComplete="current-password"
                />
              </TextField>
              <Flex justifyContent="flex-end">
                <ActionButton type="button" variant="ghost" size="xsmall" color="fg.brand">
                  비밀번호를 잊으셨나요?
                </ActionButton>
              </Flex>
            </VStack>
            <ActionButton type="submit" size="large" loading={isPending}>
              로그인
            </ActionButton>
          </form>
        </VStack>

        {/* Register */}
        <HStack gap="x1" alignItems="center" justifyContent="center">
          <Text textStyle="t4Regular" color="fg.neutralMuted">아직 계정이 없으신가요?</Text>
          <ActionButton
            type="button"
            variant="ghost"
            size="xsmall"
            color="fg.brand"
            onClick={() => navigate('/auth/register')}
          >
            회원가입
          </ActionButton>
        </HStack>

      </VStack>
    </Box>
  )
}
