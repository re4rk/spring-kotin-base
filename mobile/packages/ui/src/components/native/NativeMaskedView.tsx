import { MaskedView } from '@expo/ui/community/masked-view';
import type { MaskedViewProps } from '@expo/ui/community/masked-view';

export type NativeMaskedViewProps = MaskedViewProps;

/** `@expo/ui` drop-in for `@react-native-masked-view/masked-view`. Web: unmasked fallback. */
export function NativeMaskedView(props: NativeMaskedViewProps) {
  return <MaskedView {...props} />;
}
