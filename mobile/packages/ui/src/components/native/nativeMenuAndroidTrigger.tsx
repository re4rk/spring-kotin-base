import { IconButton } from '@base/mobile-design-system';
import { Children, isValidElement, type ReactElement, type ReactNode } from 'react';
import { Pressable, View, type ViewStyle } from 'react-native';

type TriggerLikeProps = {
  children?: ReactNode;
  style?: ViewStyle | ((state: { pressed: boolean }) => ViewStyle);
  accessibilityLabel?: string;
  accessibilityRole?: string;
  hitSlop?: number;
  onPress?: unknown;
};

function isPressableTrigger(child: ReactElement): boolean {
  if (child.type === Pressable || child.type === IconButton) {
    return true;
  }
  const props = child.props as TriggerLikeProps;
  return typeof props.onPress === 'function';
}

/**
 * Android `MenuView` wraps the trigger in its own `Pressable`. Nested pressables
 * consume taps and the dropdown never opens — render a plain `View` instead.
 */
export function nativeMenuAndroidTrigger(children: ReactNode): ReactNode {
  const only = Children.toArray(children);
  if (only.length !== 1 || !isValidElement(only[0])) {
    return children;
  }

  const child = only[0] as ReactElement<TriggerLikeProps>;
  if (!isPressableTrigger(child)) {
    return children;
  }

  const { style, children: inner, accessibilityLabel, accessibilityRole, hitSlop } = child.props;
  const flatStyle =
    typeof style === 'function' ? style({ pressed: false }) : style;

  return (
    <View
      style={flatStyle}
      accessibilityRole={(accessibilityRole as 'button' | undefined) ?? 'button'}
      accessibilityLabel={accessibilityLabel}
      hitSlop={hitSlop}>
      {inner}
    </View>
  );
}
