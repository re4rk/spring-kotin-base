import { useEffect, useRef } from 'react';
import { View } from 'react-native';

export type MemoCloseTabScreenProps = {
  onClose: () => void;
};

/** Close 탭 — `onClose` 1회 (standalone: `base://home`) */
export function MemoCloseTabScreen({ onClose }: MemoCloseTabScreenProps) {
  const didClose = useRef(false);

  useEffect(() => {
    if (didClose.current) {
      return;
    }
    didClose.current = true;
    onClose();
  }, [onClose]);

  return <View style={{ flex: 1 }} />;
}
