import type { ComponentType } from 'react';

import { CartExampleScreen } from './screens/examples/flows/CartExampleScreen';
import { CheckoutExampleScreen } from './screens/examples/flows/CheckoutExampleScreen';
import { HomeExampleScreen } from './screens/examples/flows/HomeExampleScreen';
import { ListExampleScreen } from './screens/examples/flows/ListExampleScreen';
import { LoadingExampleScreen } from './screens/examples/flows/LoadingExampleScreen';
import { LoginExampleScreen } from './screens/examples/flows/LoginExampleScreen';
import { MyPageExampleScreen } from './screens/examples/flows/MyPageExampleScreen';
import { OnboardingExampleScreen } from './screens/examples/flows/OnboardingExampleScreen';
import { PasswordExampleScreen } from './screens/examples/flows/PasswordExampleScreen';
import { ReviewExampleScreen } from './screens/examples/flows/ReviewExampleScreen';
import { SearchExampleScreen } from './screens/examples/flows/SearchExampleScreen';
import { SelectionExampleScreen } from './screens/examples/flows/SelectionExampleScreen';
import { SettingsFlowExampleScreen } from './screens/examples/flows/SettingsFlowExampleScreen';
import { SignUpExampleScreen } from './screens/examples/flows/SignUpExampleScreen';
import { SplashExampleScreen } from './screens/examples/flows/SplashExampleScreen';
import { SuccessExampleScreen } from './screens/examples/flows/SuccessExampleScreen';
import { TermsExampleScreen } from './screens/examples/flows/TermsExampleScreen';

export type FlowExampleSlug =
  | 'splash'
  | 'login'
  | 'signup'
  | 'onboarding'
  | 'home'
  | 'search'
  | 'selection'
  | 'loading'
  | 'success'
  | 'cart'
  | 'checkout'
  | 'list'
  | 'review'
  | 'password'
  | 'terms'
  | 'mypage'
  | 'settings';

type FlowExampleEntry = {
  slug: FlowExampleSlug;
  id: string;
  title: string;
  description: string;
  segment: string;
  stackTitle: string;
  Screen: ComponentType;
};

export const FLOW_EXAMPLE_ENTRIES: FlowExampleEntry[] = [
  {
    slug: 'splash',
    id: 'flow-splash',
    title: '스플래시',
    description: '브랜드 · 진입 CTA',
    segment: 'examples/splash',
    stackTitle: '스플래시',
    Screen: SplashExampleScreen,
  },
  {
    slug: 'login',
    id: 'flow-login',
    title: '로그인',
    description: '이메일 · 비밀번호 · 소셜',
    segment: 'examples/login',
    stackTitle: '로그인',
    Screen: LoginExampleScreen,
  },
  {
    slug: 'signup',
    id: 'flow-signup',
    title: '회원가입',
    description: '필수 · 선택 동의 · 가입 폼',
    segment: 'examples/signup',
    stackTitle: '회원가입',
    Screen: SignUpExampleScreen,
  },
  {
    slug: 'onboarding',
    id: 'flow-onboarding',
    title: '온보딩',
    description: '단계별 소개 · 시작하기',
    segment: 'examples/onboarding',
    stackTitle: '온보딩',
    Screen: OnboardingExampleScreen,
  },
  {
    slug: 'home',
    id: 'flow-home',
    title: '홈',
    description: '피드 · 섹션 · CTA',
    segment: 'examples/home',
    stackTitle: '홈',
    Screen: HomeExampleScreen,
  },
  {
    slug: 'search',
    id: 'flow-search',
    title: '검색',
    description: '검색창 · 최근 · 추천',
    segment: 'examples/search',
    stackTitle: '검색',
    Screen: SearchExampleScreen,
  },
  {
    slug: 'selection',
    id: 'flow-selection',
    title: '선택',
    description: '단일 · 다중 선택',
    segment: 'examples/selection',
    stackTitle: '선택',
    Screen: SelectionExampleScreen,
  },
  {
    slug: 'loading',
    id: 'flow-loading',
    title: '로딩',
    description: '전체 · 인라인 로딩',
    segment: 'examples/loading',
    stackTitle: '로딩',
    Screen: LoadingExampleScreen,
  },
  {
    slug: 'success',
    id: 'flow-success',
    title: '성공 · 완료',
    description: '완료 상태 · 다음 액션',
    segment: 'examples/success',
    stackTitle: '완료',
    Screen: SuccessExampleScreen,
  },
  {
    slug: 'cart',
    id: 'flow-cart',
    title: '장바구니',
    description: '수량 · 합계 · 결제',
    segment: 'examples/cart',
    stackTitle: '장바구니',
    Screen: CartExampleScreen,
  },
  {
    slug: 'checkout',
    id: 'flow-checkout',
    title: '주문 · 결제',
    description: '배송 · 결제 수단 · 주문',
    segment: 'examples/checkout',
    stackTitle: '주문/결제',
    Screen: CheckoutExampleScreen,
  },
  {
    slug: 'list',
    id: 'flow-list',
    title: '리스트',
    description: '필터 · ListRow · 더보기',
    segment: 'examples/list',
    stackTitle: '리스트',
    Screen: ListExampleScreen,
  },
  {
    slug: 'review',
    id: 'flow-review',
    title: '리뷰',
    description: '별점 · 사진 · 작성',
    segment: 'examples/review',
    stackTitle: '리뷰',
    Screen: ReviewExampleScreen,
  },
  {
    slug: 'password',
    id: 'flow-password',
    title: '비밀번호',
    description: '재설정 · 확인',
    segment: 'examples/password',
    stackTitle: '비밀번호',
    Screen: PasswordExampleScreen,
  },
  {
    slug: 'terms',
    id: 'flow-terms',
    title: '이용약관',
    description: '스크롤 약관 · 동의',
    segment: 'examples/terms',
    stackTitle: '이용약관',
    Screen: TermsExampleScreen,
  },
  {
    slug: 'mypage',
    id: 'flow-mypage',
    title: '마이페이지',
    description: '프로필 · 메뉴 · 통계',
    segment: 'examples/mypage',
    stackTitle: '마이페이지',
    Screen: MyPageExampleScreen,
  },
  {
    slug: 'settings',
    id: 'flow-settings',
    title: '설정',
    description: '앱 설정 · 알림 · 계정',
    segment: 'examples/settings',
    stackTitle: '설정',
    Screen: SettingsFlowExampleScreen,
  },
];

const bySlug = new Map(FLOW_EXAMPLE_ENTRIES.map((entry) => [entry.slug, entry]));

export function isFlowExampleSlug(value: string): value is FlowExampleSlug {
  return bySlug.has(value as FlowExampleSlug);
}

export function getFlowExampleEntry(slug: FlowExampleSlug) {
  const entry = bySlug.get(slug);
  if (!entry) {
    throw new Error(`Unknown flow example: ${slug}`);
  }
  return entry;
}

export function getFlowExampleMenuDefinitions() {
  return FLOW_EXAMPLE_ENTRIES.map(({ id, title, description, segment }) => ({
    id,
    title,
    description,
    segment,
  }));
}
