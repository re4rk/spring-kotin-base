export type HomeAppEntry = {
  id: string;
  title: string;
  description: string;
  yarnScript?: string;
};

/** 목록 탭. Memo는 독립 탭뷰, Dev만 별도 앱 */
export const HOME_APPS: HomeAppEntry[] = [
  {
    id: 'auth',
    title: 'Auth',
    description: '로그인 · 회원가입',
    yarnScript: 'start:auth',
  },
  {
    id: 'memo',
    title: 'Memo',
    description: '작성 · 검색 · 보관',
    yarnScript: 'start:memo',
  },
  {
    id: 'chat',
    title: 'Chat',
    description: 'Gemini AI 채팅',
    yarnScript: 'start:chat',
  },
  {
    id: 'photos',
    title: 'Photos',
    description: '촬영 · 앨범 보관',
    yarnScript: 'start:photos',
  },
  {
    id: 'dev',
    title: 'Dev',
    description: '디자인 시스템 · 예시',
    yarnScript: 'start:dev',
  },
];
