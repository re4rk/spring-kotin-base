import {
  BottomSheet,
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetView,
  type BottomSheetMethods,
  type BottomSheetProps,
  type BottomSheetViewProps,
} from '@expo/ui/community/bottom-sheet';
import { forwardRef, type ReactNode } from 'react';

export type NativeBottomSheetProps = BottomSheetProps & {
  children: ReactNode;
};

export type NativeBottomSheetModalProps = BottomSheetProps & {
  children: ReactNode;
};

export type NativeBottomSheetContentProps = BottomSheetViewProps;

/** Provider for modal sheets (`@expo/ui` — passthrough on native). */
export function NativeBottomSheetProvider({ children }: { children: ReactNode }) {
  return <BottomSheetModalProvider>{children}</BottomSheetModalProvider>;
}

/** Content wrapper inside a sheet (dynamic sizing when snap points omitted). */
export function NativeBottomSheetContent(props: NativeBottomSheetContentProps) {
  return <BottomSheetView {...props} />;
}

/**
 * Inline / persistent bottom sheet (`@expo/ui` / `@gorhom/bottom-sheet` API).
 * Use `index={-1}` to start closed, then `ref.snapToIndex(0)`.
 */
export const NativeBottomSheet = forwardRef<BottomSheetMethods, NativeBottomSheetProps>(
  function NativeBottomSheet({ children, ...props }, ref) {
    return (
      <BottomSheet ref={ref} {...props}>
        <BottomSheetView>{children}</BottomSheetView>
      </BottomSheet>
    );
  },
);

/**
 * Modal bottom sheet — starts closed; open with `ref.present()`.
 */
export const NativeBottomSheetModal = forwardRef<BottomSheetMethods, NativeBottomSheetModalProps>(
  function NativeBottomSheetModal({ children, ...props }, ref) {
    return (
      <BottomSheetModal ref={ref} {...props}>
        <BottomSheetView>{children}</BottomSheetView>
      </BottomSheetModal>
    );
  },
);

export type { BottomSheetMethods as NativeBottomSheetRef };
