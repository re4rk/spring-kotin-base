import type { PagerViewRef } from '@expo/ui/community/pager-view';
import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';

import type { NativePagerViewProps } from './NativePagerView';

export type NativePagerViewRef = PagerViewRef;

/** Web: horizontal scroll stand-in (community PagerView is native-only). */
export function NativePagerView({
  children,
  style,
  initialPage = 0,
}: NativePagerViewProps) {
  const pages = normalizePages(children);

  return (
    <ScrollView
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      contentOffset={{ x: initialPage * 280, y: 0 }}
      style={[{ width: '100%' }, style]}>
      {pages.map((page, index) => (
        <View key={index} style={{ width: 280 }}>
          {page}
        </View>
      ))}
    </ScrollView>
  );
}

function normalizePages(children: ReactNode): ReactNode[] {
  const list = Array.isArray(children) ? children : [children];
  return list.filter((child) => child != null && child !== false);
}
