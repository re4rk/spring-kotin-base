import { Redirect } from 'expo-router';

export default function DevIndexRedirect() {
  return <Redirect href="/dev/(tabs)/design-system" />;
}
