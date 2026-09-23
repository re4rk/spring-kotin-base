import { Picker } from '@expo/ui/community/picker';
import type { PickerItemValue, PickerProps } from '@expo/ui/community/picker';

export type NativePickerItem<T extends PickerItemValue = string> = {
  label: string;
  value: T;
  enabled?: boolean;
};

export type NativePickerProps<T extends PickerItemValue = string> = Omit<
  PickerProps<T>,
  'children'
> & {
  items: NativePickerItem<T>[];
};

/** `@expo/ui` drop-in for `@react-native-picker/picker` with an `items` array API. */
export function NativePicker<T extends PickerItemValue = string>({
  items,
  ...props
}: NativePickerProps<T>) {
  return (
    <Picker {...props}>
      {items.map((item) => (
        <Picker.Item
          key={String(item.value)}
          label={item.label}
          value={item.value}
          enabled={item.enabled}
        />
      ))}
    </Picker>
  );
}
