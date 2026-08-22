import { Outlet } from 'react-router-dom'
import { Flex } from '@seed-design/react'

export function AuthLayout() {
  return (
    <Flex
      minHeight="100svh"
      alignItems="center"
      justifyContent="center"
      bg="bg.layerBasement"
      p="x4"
    >
      <Outlet />
    </Flex>
  )
}
