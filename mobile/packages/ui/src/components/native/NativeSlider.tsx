import { Slider } from '@expo/ui/community/slider';
import type { SliderProps } from '@expo/ui/community/slider';

export type NativeSliderProps = SliderProps;

/** `@expo/ui` drop-in for `@react-native-community/slider`. */
export function NativeSlider(props: NativeSliderProps) {
  return <Slider {...props} />;
}
