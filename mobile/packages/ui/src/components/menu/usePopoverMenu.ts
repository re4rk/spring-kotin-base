import { useCallback, useMemo, useRef, useState } from 'react';
import type { View } from 'react-native';

import type { PopoverMenuAnchor } from './types';

export function usePopoverMenu() {
  const [visible, setVisible] = useState(false);
  const [anchor, setAnchor] = useState<PopoverMenuAnchor | null>(null);
  const triggerRef = useRef<View>(null);

  const close = useCallback(() => {
    setVisible(false);
  }, []);

  const openFromRef = useCallback(() => {
    triggerRef.current?.measureInWindow((x, y, width, height) => {
      setAnchor({ x, y, width, height });
      setVisible(true);
    });
  }, []);

  const openAtAnchor = useCallback((next: PopoverMenuAnchor) => {
    setAnchor(next);
    setVisible(true);
  }, []);

  const menuProps = useMemo(
    () => ({
      visible,
      anchor,
      onClose: close,
    }),
    [anchor, close, visible],
  );

  return {
    triggerRef,
    visible,
    anchor,
    openFromRef,
    openAtAnchor,
    close,
    menuProps,
  };
}

/** @deprecated use usePopoverMenu */
export const useOverlayMenu = usePopoverMenu;
