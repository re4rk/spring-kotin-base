import * as ExpoHaptics from 'expo-haptics';
import { Platform } from 'react-native';

export type HapticKind =
  | 'selection'
  | 'light'
  | 'medium'
  | 'heavy'
  | 'success'
  | 'warning'
  | 'error';

async function runHaptic(fn: () => Promise<void>): Promise<void> {
  if (Platform.OS === 'web') {
    return;
  }
  try {
    await fn();
  } catch {
    // iOS Simulator 등 미지원 환경
  }
}

/** 통합 햅틱 API — UI·feature에서 `@base/native`만 import */
export async function triggerHaptic(kind: HapticKind): Promise<void> {
  switch (kind) {
    case 'selection':
      return runHaptic(() => ExpoHaptics.selectionAsync());
    case 'light':
      return runHaptic(() =>
        ExpoHaptics.impactAsync(ExpoHaptics.ImpactFeedbackStyle.Light),
      );
    case 'medium':
      return runHaptic(() =>
        ExpoHaptics.impactAsync(ExpoHaptics.ImpactFeedbackStyle.Medium),
      );
    case 'heavy':
      return runHaptic(() =>
        ExpoHaptics.impactAsync(ExpoHaptics.ImpactFeedbackStyle.Heavy),
      );
    case 'success':
      return runHaptic(() =>
        ExpoHaptics.notificationAsync(ExpoHaptics.NotificationFeedbackType.Success),
      );
    case 'warning':
      return runHaptic(() =>
        ExpoHaptics.notificationAsync(ExpoHaptics.NotificationFeedbackType.Warning),
      );
    case 'error':
      return runHaptic(() =>
        ExpoHaptics.notificationAsync(ExpoHaptics.NotificationFeedbackType.Error),
      );
    default: {
      const _exhaustive: never = kind;
      return _exhaustive;
    }
  }
}

export const haptics = {
  selection: () => triggerHaptic('selection'),
  light: () => triggerHaptic('light'),
  medium: () => triggerHaptic('medium'),
  heavy: () => triggerHaptic('heavy'),
  success: () => triggerHaptic('success'),
  warning: () => triggerHaptic('warning'),
  error: () => triggerHaptic('error'),
} as const;
