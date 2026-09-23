import type { RouteObject } from 'react-router-dom'
import { ProtectedRoute } from '../auth/ProtectedRoute'
import { AppLayout } from '../layouts/AppLayout'
import { DashboardPage } from './pages/DashboardPage'
import { CreateProductPage } from '../product/pages/CreateProductPage'
import { ProductListPage } from '../product/pages/ProductListPage'
import { CreatePostPage } from '../blog/pages/CreatePostPage'
import { PostDetailPage } from '../blog/pages/PostDetailPage'
import { PostEditPage } from '../blog/pages/PostEditPage'
import { PostListPage } from '../blog/pages/PostListPage'

export const dashboardRoutes: RouteObject[] = [
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/dashboard', element: <DashboardPage /> },
          { path: '/products', element: <ProductListPage /> },
          { path: '/products/new', element: <CreateProductPage /> },
          { path: '/posts', element: <PostListPage /> },
          { path: '/posts/new', element: <CreatePostPage /> },
          { path: '/posts/:id/edit', element: <PostEditPage /> },
          { path: '/posts/:id', element: <PostDetailPage /> },
        ],
      },
    ],
  },
]
