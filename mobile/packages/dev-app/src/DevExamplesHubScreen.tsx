import { DevHubScreen } from './DevHubScreen';
import { getDevExampleMenuItems } from './devMenuItems';

export type DevExamplesHubScreenProps = {
  routePrefix?: string;
};

export function DevExamplesHubScreen({ routePrefix = '/dev' }: DevExamplesHubScreenProps) {
  return (
    <DevHubScreen
      title="예시"
      subtitle="프로필 · 알림 · 글쓰기 등 화면 흐름"
      menuItems={getDevExampleMenuItems(routePrefix)}
      sectionFooter="실서비스 UX를 DS + Native로 재구성한 데모"
    />
  );
}
