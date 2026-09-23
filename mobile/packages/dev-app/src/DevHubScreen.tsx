import { useRouter, type Href } from 'expo-router';
import { SettingsRow, SettingsScreen, SettingsSection } from '@base/mobile-ui';

import { devMenuItems } from './devMenuItems';

export type DevHubScreenProps = {
  /** Override when demos live under a nested path (e.g. `/dev` in another host app). */
  menuItems?: typeof devMenuItems;
};

export function DevHubScreen({ menuItems = devMenuItems }: DevHubScreenProps) {
  const router = useRouter();

  return (
    <SettingsScreen title="Dev" subtitle="@base/mobile-dev-app · 공용 데모">
      <SettingsSection title="Screens" footer="다른 Expo 앱은 dev-app 패키지 + 라우트 re-export로 붙일 수 있습니다.">
        {menuItems.map((item, index) => (
          <SettingsRow
            key={item.id}
            label={item.title}
            description={item.description}
            onPress={() => router.push(item.href as Href)}
            showSeparator={index < menuItems.length - 1}
          />
        ))}
      </SettingsSection>
    </SettingsScreen>
  );
}
