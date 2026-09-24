import { useWindowDimensions } from 'react-native';

/** 태블릿·가로 모드 등 반응형 분기용 (회전 시 `useWindowDimensions`가 다시 계산됨) */
export function useLayoutMetrics() {
  const { width, height, fontScale, scale } = useWindowDimensions();
  const shortSide = Math.min(width, height);
  const longSide = Math.max(width, height);
  const isLandscape = width > height;
  const isTablet = shortSide >= 600;

  return {
    width,
    height,
    shortSide,
    longSide,
    scale,
    fontScale,
    isLandscape,
    isTablet,
    /** 가로·태블릿에서 본문 최대 너비 */
    contentMaxWidth: isTablet || isLandscape ? 720 : undefined,
  };
}
