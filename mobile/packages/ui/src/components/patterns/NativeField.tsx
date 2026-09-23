import type { ReactNode } from 'react';

import { LabeledControl, type LabeledControlProps } from './LabeledControl';

export type NativeFieldProps = Omit<LabeledControlProps, 'children'> & {
  children: ReactNode;
};

/** DS 라벨 + `@expo/ui` community 컨trol 슬롯 */
export function NativeField(props: NativeFieldProps) {
  return <LabeledControl {...props} />;
}
