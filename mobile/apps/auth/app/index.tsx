import { Redirect } from 'expo-router';

import { AUTH_ROUTES } from '@/features/auth';

export default function AuthAppIndex() {
  return <Redirect href={AUTH_ROUTES.login} />;
}
