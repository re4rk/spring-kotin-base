import type { RouteObject } from 'react-router-dom'
import { Navigate } from 'react-router-dom'
import { DocsLayout } from './layouts/DocsLayout'
import { TypographyPage } from './pages/TypographyPage'
import { ColorsPage } from './pages/ColorsPage'
import { ButtonPage } from './pages/ButtonPage'
import { FormPage } from './pages/FormPage'
import { FeedbackPage } from './pages/FeedbackPage'
import { OverlayPage } from './pages/OverlayPage'
import { NavigationPage } from './pages/NavigationPage'

export const docsRoutes: RouteObject[] = [
  {
    path: '/design-system',
    element: <DocsLayout />,
    children: [
      { index: true, element: <Navigate to="/design-system/typography" replace /> },
      { path: 'typography', element: <TypographyPage /> },
      { path: 'colors', element: <ColorsPage /> },
      { path: 'buttons', element: <ButtonPage /> },
      { path: 'form', element: <FormPage /> },
      { path: 'feedback', element: <FeedbackPage /> },
      { path: 'overlay', element: <OverlayPage /> },
      { path: 'navigation', element: <NavigationPage /> },
    ],
  },
]
