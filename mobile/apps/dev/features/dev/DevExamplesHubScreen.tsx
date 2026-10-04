import { DevHubScreen } from './DevHubScreen';
import { getDevExampleMenuItems } from './devMenuItems';

export type DevExamplesHubScreenProps = {
  routePrefix?: string;
  includeTopInset?: boolean;
};

export function DevExamplesHubScreen({
  routePrefix = '',
  includeTopInset,
}: DevExamplesHubScreenProps) {
  return (
    <DevHubScreen
      title="예시"
      subtitle="스플래시 · 로그인 · 홈 · 결제 등 화면 카탈로그"
      menuItems={getDevExampleMenuItems(routePrefix)}
      sectionFooter="실서비스 UX를 DS + Native로 재구성한 데모"
      includeTopInset={includeTopInset}
    />
  );
}
