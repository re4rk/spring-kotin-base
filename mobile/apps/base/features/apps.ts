export type HomeAppEntry = {
  id: string;
  title: string;
  description: string;
  yarnScript?: string;
};

/** 홈에서 여는 `@base/*` feature 앱 (Memo는 상단 버튼 · Settings는 base 탭) */
export const HOME_APPS: HomeAppEntry[] = [
  {
    id: 'auth',
    title: 'Auth',
    description: '로그인 · 회원가입',
    yarnScript: 'start:auth',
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
