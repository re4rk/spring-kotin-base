/**
 * Raw palette — UI에서는 theme semantic colors 사용.
 * 톤 참고: 국내 핀테크·슈퍼앱(토스·카카오·네이버) 계열 — 쿨 그레이 바탕 + 선명 primary.
 */
export const palette = {
  /** Toss-like primary */
  blue500: '#3182F6',
  blue600: '#1B64DA',
  blue700: '#194AA6',
  blue50: '#E8F3FF',

  /** Naver-adjacent accent (보조/링크용 확장) */
  green500: '#03C75A',
  green600: '#02A84D',

  /** Kakao-adjacent warm accent (포인트·배지 확장) */
  yellow400: '#FEE500',
  yellow900: '#3C1E1E',

  neutral0: '#FFFFFF',
  /** 페이지 배경 (토스 #F2F4F6 계열) */
  neutral50: '#F2F4F6',
  neutral100: '#E5E8EB',
  neutral200: '#D1D6DB',
  neutral400: '#8B95A1',
  neutral600: '#6B7684',
  neutral800: '#4E5968',
  /** 본문 primary (순수 #000 대신 블루그레이) */
  neutral900: '#333D4B',
  neutral950: '#191F28',

  red500: '#F04452',
  red600: '#D92D20',
  greenSuccess: '#00C471',
  greenSuccessDark: '#00A866',
} as const;
