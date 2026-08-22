import { useState } from 'react'
import type { ReactNode } from 'react'
import { useQuery } from '@tanstack/react-query'
import { adminApi } from '@base/api'
import type { UserResponse } from '@base/api'
import { Badge, Box, Flex, HStack, Text, VStack } from '@seed-design/react'
import { ActionButton } from 'seed-design/ui/action-button'
import { ProgressCircle } from 'seed-design/ui/progress-circle'

function UserRoles({ roles }: { roles: UserResponse['roles'] }) {
  return (
    <>
      {roles.map((role) => (
        <Badge key={role} tone={role === 'ADMIN' ? 'brand' : 'neutral'} variant="weak">
          {role}
        </Badge>
      ))}
    </>
  )
}

function UserCardItem({ user }: { user: UserResponse }) {
  return (
    <Box
      as="article"
      bg="bg.layerDefault"
      borderWidth={1}
      borderColor="stroke.neutralMuted"
      borderRadius="r2"
      p="x4"
    >
      <Flex align="flex-start" justify="space-between" gap="x3" mb="x3">
        <VStack gap="x1">
          <Text textStyle="t5Regular">{user.name}</Text>
          <Text textStyle="t2Regular" color="fg.neutralMuted">
            ID {user.id}
          </Text>
        </VStack>
        <Flex flexWrap="wrap" gap="x1" justify="flex-end">
          <UserRoles roles={user.roles} />
        </Flex>
      </Flex>
      <VStack gap="x2">
        <Flex align="center" justify="space-between" gap="x2">
          <Text textStyle="t2Medium" color="fg.neutralMuted" style={{ flexShrink: 0 }}>
            이메일
          </Text>
          <Text textStyle="t4Regular" align="right" style={{ wordBreak: 'break-all' }}>
            {user.email}
          </Text>
        </Flex>
      </VStack>
    </Box>
  )
}

function HeaderCell({ children }: { children: ReactNode }) {
  return (
    <Box
      as="th"
      px="x4"
      py="x3"
      bg="bg.neutralWeak"
      borderBottomWidth={1}
      borderColor="stroke.neutralMuted"
      style={{ textAlign: 'left', whiteSpace: 'nowrap' }}
    >
      <Text textStyle="t2Bold" color="fg.neutralMuted">
        {children}
      </Text>
    </Box>
  )
}

function BodyCell({ children }: { children: ReactNode }) {
  return (
    <Box
      as="td"
      px="x4"
      py="x3"
      borderBottomWidth={1}
      borderColor="stroke.neutralSubtle"
    >
      <Text textStyle="t4Regular">{children}</Text>
    </Box>
  )
}

export function UsersPage() {
  const [page, setPage] = useState(0)

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'users', page],
    queryFn: () => adminApi.listUsers(page),
  })

  return (
    <VStack gap="x6">
      <VStack gap="x1">
        <Text as="h2" textStyle="t9Bold">
          유저 관리
        </Text>
        <Text as="p" textStyle="t4Regular" color="fg.neutralMuted">
          {data ? `전체 ${data.totalElements}명` : ''}
        </Text>
      </VStack>

      {isLoading ? (
        <Flex align="center" justify="center" p="x12">
          <ProgressCircle size="40" tone="brand" aria-label="유저 목록을 불러오는 중" />
        </Flex>
      ) : (
        <>
          <VStack gap="x3" hideFrom="md">
            {data?.content.map((user) => (
              <UserCardItem key={user.id} user={user} />
            ))}
          </VStack>

          <Box display={{ base: 'none', md: 'block' }} overflowX="auto">
            <Box
              as="table"
              width="full"
              bg="bg.layerDefault"
              borderWidth={1}
              borderColor="stroke.neutralMuted"
              borderRadius="r2"
              style={{ borderCollapse: 'collapse', overflow: 'hidden' }}
            >
              <thead>
                <tr>
                  <HeaderCell>ID</HeaderCell>
                  <HeaderCell>이름</HeaderCell>
                  <HeaderCell>이메일</HeaderCell>
                  <HeaderCell>역할</HeaderCell>
                </tr>
              </thead>
              <tbody>
                {data?.content.map((user) => (
                  <tr key={user.id}>
                    <BodyCell>{user.id}</BodyCell>
                    <BodyCell>{user.name}</BodyCell>
                    <BodyCell>{user.email}</BodyCell>
                    <Box
                      as="td"
                      px="x4"
                      py="x3"
                      borderBottomWidth={1}
                      borderColor="stroke.neutralSubtle"
                    >
                      <Flex flexWrap="wrap" gap="x1">
                        <UserRoles roles={user.roles} />
                      </Flex>
                    </Box>
                  </tr>
                ))}
              </tbody>
            </Box>
          </Box>
        </>
      )}

      {data && data.totalPages > 1 && (
        <HStack gap="x2" align="center" justify="center" flexWrap="wrap">
          <ActionButton
            variant="neutralWeak"
            size="small"
            disabled={page === 0}
            onClick={() => setPage((p) => p - 1)}
          >
            이전
          </ActionButton>
          <Text textStyle="t4Regular" color="fg.neutralMuted">
            {page + 1} / {data.totalPages}
          </Text>
          <ActionButton
            variant="neutralWeak"
            size="small"
            disabled={page >= data.totalPages - 1}
            onClick={() => setPage((p) => p + 1)}
          >
            다음
          </ActionButton>
        </HStack>
      )}
    </VStack>
  )
}
