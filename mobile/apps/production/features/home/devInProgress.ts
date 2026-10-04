import type { Href } from 'expo-router';

export type DevInProgressStatus = 'dev' | 'planned';

export type DevInProgressItem = {
  id: string;
  title: string;
  description: string;
  status: DevInProgressStatus;
  href?: Href;
};

/** 홈 «개발 중» 목록 — 기능 추가 시 여기에 등록 */
export const DEV_IN_PROGRESS_ITEMS: DevInProgressItem[] = [
  {
    id: 'memo',
    title: '메모장',
    description: '간단 메모 · 기기 로컬 저장',
    status: 'dev',
    href: '/memo',
  },
];
