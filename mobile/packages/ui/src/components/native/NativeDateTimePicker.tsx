import { DateTimePicker } from '@expo/ui/community/datetime-picker';
import type { DateTimePickerProps } from '@expo/ui/community/datetime-picker';

export type NativeDateTimePickerProps = DateTimePickerProps;

/** `@expo/ui` drop-in for `@react-native-community/datetimepicker`. */
export function NativeDateTimePicker(props: NativeDateTimePickerProps) {
  return <DateTimePicker {...props} />;
}
