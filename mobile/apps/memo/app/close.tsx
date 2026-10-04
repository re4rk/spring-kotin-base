import { useCallback } from 'react';

import { MemoCloseTabScreen, openProductApp } from '@/features/memo';

export default function MemoCloseTabRoute() {
  const onClose = useCallback(() => {
    void openProductApp();
  }, []);

  return <MemoCloseTabScreen onClose={onClose} />;
}
