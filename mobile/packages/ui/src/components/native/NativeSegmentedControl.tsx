import { SegmentedControl } from '@expo/ui/community/segmented-control';
import type { SegmentedControlProps } from '@expo/ui/community/segmented-control';

import { useNativeBrand } from '../../brand/useNativeBrand';

export type NativeSegmentedControlProps = SegmentedControlProps & {
  /** Convenience when you only need the selected index. */
  onSelectedIndexChange?: (index: number, value: string) => void;
};

/** `@expo/ui` drop-in for `@react-native-segmented-control/segmented-control`. */
export function NativeSegmentedControl({
  onChange,
  onSelectedIndexChange,
  onValueChange,
  tintColor,
  appearance,
  ...props
}: NativeSegmentedControlProps) {
  const brand = useNativeBrand();

  return (
    <SegmentedControl
      {...props}
      tintColor={tintColor ?? brand.tintColor}
      appearance={appearance ?? brand.themeVariant}
      onChange={(event) => {
        onChange?.(event);
        onSelectedIndexChange?.(
          event.nativeEvent.selectedSegmentIndex,
          event.nativeEvent.value,
        );
      }}
      onValueChange={onValueChange}
    />
  );
}
