import { MemoScreen } from '@/features/memo/MemoScreen';

/** Add 탭 — 메모 작성만 */
export function AddScreen() {
  return <MemoScreen title="Add" idleSubtitle="메모 작성 · 자동 저장" />;
}
