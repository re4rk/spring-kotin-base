import { PagerView } from '@expo/ui/community/pager-view';
import type { PagerViewProps, PagerViewRef } from '@expo/ui/community/pager-view';
import { forwardRef } from 'react';

export type NativePagerViewProps = PagerViewProps;
export type NativePagerViewRef = PagerViewRef;

/** `@expo/ui` drop-in for `react-native-pager-view` (iOS · Android). */
export const NativePagerView = forwardRef<NativePagerViewRef, NativePagerViewProps>(
  function NativePagerView(props, ref) {
    return <PagerView {...props} ref={ref} />;
  },
);
