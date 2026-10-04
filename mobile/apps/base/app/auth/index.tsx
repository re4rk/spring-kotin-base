import { Redirect } from 'expo-router';
import { AUTH_ROUTES } from '@base/auth/auth';

export default function AuthIndex() {
  return <Redirect href={AUTH_ROUTES.login} />;
}
