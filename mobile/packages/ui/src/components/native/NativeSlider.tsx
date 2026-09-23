import { Slider } from '@expo/ui/community/slider';
import type { SliderProps } from '@expo/ui/community/slider';

import { useNativeBrand } from '../../brand/useNativeBrand';

export type NativeSliderProps = SliderProps;

/** `@expo/ui` drop-in for `@react-native-community/slider`. DS primary → track/thumb tint. */
export function NativeSlider({
  minimumTrackTintColor,
  thumbTintColor,
  ...props
}: NativeSliderProps) {
  const brand = useNativeBrand();

  return (
    <Slider
      {...props}
      minimumTrackTintColor={minimumTrackTintColor ?? brand.minimumTrackTintColor}
      thumbTintColor={thumbTintColor ?? brand.accent}
    />
  );
}
