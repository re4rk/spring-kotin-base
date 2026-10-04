import { DevHubScreen } from './DevHubScreen';
import { getDevDesignSystemMenuItems } from './devMenuItems';

export type DevDesignSystemHubScreenProps = {
  routePrefix?: string;
  includeTopInset?: boolean;
};

export function DevDesignSystemHubScreen({
  routePrefix = '',
  includeTopInset,
}: DevDesignSystemHubScreenProps) {
  return (
    <DevHubScreen
      title="디자인 시스템"
      subtitle="컴포넌트 · 폼 · 설정 · @expo/ui Native"
      menuItems={getDevDesignSystemMenuItems(routePrefix)}
      sectionFooter="DS · mobile-ui 템플릿 미리보기"
      includeTopInset={includeTopInset}
    />
  );
}
