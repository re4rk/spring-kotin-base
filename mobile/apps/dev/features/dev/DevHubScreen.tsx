import { useRouter, type Href } from 'expo-router';
import { SettingsRow, SettingsScreen, SettingsSection } from '@base/ui';

import { devMenuItems, type DevMenuItem } from './devMenuItems';
import { useDevShellNav } from './devShellNav';

export type DevHubScreenProps = {
  menuItems?: DevMenuItem[];
  title?: string;
  subtitle?: string;
  sectionFooter?: string;
  includeTopInset?: boolean;
};

export function DevHubScreen({
  menuItems = devMenuItems,
  title = 'Dev',
  subtitle = '템플릿 · 예시 · @expo/ui',
  sectionFooter = '목록은 features/dev/devMenuItems.ts · getDevMenuItems("/dev")',
  includeTopInset = true,
}: DevHubScreenProps) {
  const router = useRouter();
  const shell = useDevShellNav();

  return (
    <SettingsScreen
      title={title}
      subtitle={subtitle}
      horizontalInset="none"
      includeTopInset={includeTopInset}>
      <SettingsSection title="목록" footer={sectionFooter} appearance="plain">
        {menuItems.map((item, index) => (
          <SettingsRow
            key={item.id}
            label={item.title}
            description={item.description}
            onPress={() => {
              if (shell) {
                shell.open(item.href);
                return;
              }
              router.push(item.href as Href);
            }}
            showSeparator={index < menuItems.length - 1}
          />
        ))}
      </SettingsSection>
    </SettingsScreen>
  );
}
