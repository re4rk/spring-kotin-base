import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Flex, HStack, Text, VStack } from '@seed-design/react'
import { ActionButton } from 'seed-design/ui/action-button'
import { Callout } from 'seed-design/ui/callout'
import { TextField, TextFieldInput } from 'seed-design/ui/text-field'
import { useRegisterMutation } from '../mutations'

export function RegisterPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [validationError, setValidationError] = useState<string | null>(null)

  const { mutate: register, isPending, error } = useRegisterMutation()

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setValidationError(null)

    if (password !== confirmPassword) {
      setValidationError('비밀번호가 일치하지 않습니다.')
      return
    }

    register({ email, name, password }, {
      onSuccess: () => navigate('/auth/login', { state: { registered: true } }),
    })
  }

  const displayError = validationError ?? error?.message ?? null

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
            <Text as="h1" textStyle="t8Bold" color="fg.neutral">회원가입</Text>
            <Text textStyle="t4Regular" color="fg.neutralMuted">
              Base 계정을 만들어 시작하세요
            </Text>
          </VStack>
        </VStack>

        {/* Error */}
        {displayError && <Callout tone="critical" description={displayError} />}

        {/* Form */}
        <VStack asChild gap="x3">
          <form onSubmit={handleSubmit}>
            <TextField label="이름" required value={name} onValueChange={(d) => setName(d.value)}>
              <TextFieldInput type="text" placeholder="홍길동" autoComplete="name" required />
            </TextField>
            <TextField label="이메일" required value={email} onValueChange={(d) => setEmail(d.value)}>
              <TextFieldInput
                type="email"
                placeholder="name@company.com"
                autoComplete="email"
                required
              />
            </TextField>
            <TextField
              label="비밀번호"
              required
              value={password}
              onValueChange={(d) => setPassword(d.value)}
            >
              <TextFieldInput
                type="password"
                placeholder="비밀번호를 입력하세요"
                autoComplete="new-password"
                required
              />
            </TextField>
            <TextField
              label="비밀번호 확인"
              required
              value={confirmPassword}
              onValueChange={(d) => setConfirmPassword(d.value)}
            >
              <TextFieldInput
                type="password"
                placeholder="비밀번호를 다시 입력하세요"
                autoComplete="new-password"
                required
              />
            </TextField>
            <ActionButton type="submit" size="large" loading={isPending}>
              가입하기
            </ActionButton>
          </form>
        </VStack>

        {/* Login */}
        <HStack gap="x1" alignItems="center" justifyContent="center">
          <Text textStyle="t4Regular" color="fg.neutralMuted">이미 계정이 있으신가요?</Text>
          <ActionButton
            type="button"
            variant="ghost"
            size="xsmall"
            color="fg.brand"
            onClick={() => navigate('/auth/login')}
          >
            로그인
          </ActionButton>
        </HStack>

      </VStack>
    </Box>
  )
}
