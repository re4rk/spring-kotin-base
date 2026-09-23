import { useRouter, type Href } from 'expo-router';
import { SettingsRow, SettingsScreen, SettingsSection } from '@base/mobile-ui';

import { embeddedDevMenuItems, type DevMenuItem } from './devMenuItems';

export type DevHubScreenProps = {
  menuItems?: DevMenuItem[];
};

export function DevHubScreen({ menuItems = embeddedDevMenuItems }: DevHubScreenProps) {
  const router = useRouter();

  return (
    <SettingsScreen title="Dev" subtitle="템플릿 · @expo/ui 네이티브 · 디자인 컴포넌트">
      <SettingsSection title="목록" footer="다른 Expo 앱은 @base/mobile-dev-app + getDevMenuItems()로 동일 목록을 쓸 수 있습니다.">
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
