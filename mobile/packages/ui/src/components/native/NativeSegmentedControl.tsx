import { SegmentedControl } from '@expo/ui/community/segmented-control';
import type { SegmentedControlProps } from '@expo/ui/community/segmented-control';

export type NativeSegmentedControlProps = SegmentedControlProps & {
  /** Convenience when you only need the selected index. */
  onSelectedIndexChange?: (index: number, value: string) => void;
};

/** `@expo/ui` drop-in for `@react-native-segmented-control/segmented-control`. */
export function NativeSegmentedControl({
  onChange,
  onSelectedIndexChange,
  onValueChange,
  ...props
}: NativeSegmentedControlProps) {
  return (
    <SegmentedControl
      {...props}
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
