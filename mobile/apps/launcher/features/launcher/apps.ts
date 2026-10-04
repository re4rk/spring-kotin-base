export type LauncherAppEntry = {
  id: string;
  title: string;
  description: string;
  yarnScript?: string;
};

/** 런처 «앱» 목록 — `@base/*` feature 앱 */
export const LAUNCHER_APPS: LauncherAppEntry[] = [
  {
    id: 'auth',
    title: 'Auth',
    description: '로그인 · 회원가입',
    yarnScript: 'start:auth',
  },
  {
    id: 'memo',
    title: 'Memo',
    description: 'Archive · Add · Search',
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
    id: 'settings',
    title: 'Settings',
    description: '테마 · 계정 · 알림',
    yarnScript: 'start:settings',
  },
  {
    id: 'dev',
    title: 'Dev',
    description: '디자인 시스템 · 예시',
    yarnScript: 'start:dev',
  },
];
