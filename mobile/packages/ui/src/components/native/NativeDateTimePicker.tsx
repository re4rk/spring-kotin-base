import { DateTimePicker } from '@expo/ui/community/datetime-picker';
import type { DateTimePickerProps } from '@expo/ui/community/datetime-picker';

import { useNativeBrand } from '../../brand/useNativeBrand';

export type NativeDateTimePickerProps = DateTimePickerProps;

/** `@expo/ui` drop-in for `@react-native-community/datetimepicker`. */
export function NativeDateTimePicker({
  accentColor,
  themeVariant,
  ...props
}: NativeDateTimePickerProps) {
  const brand = useNativeBrand();

  return (
    <DateTimePicker
      {...props}
      accentColor={accentColor ?? brand.accent}
      themeVariant={themeVariant ?? brand.themeVariant}
    />
  );
}
