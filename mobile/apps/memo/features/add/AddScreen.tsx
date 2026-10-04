import { MemoScreen } from '../memo/MemoScreen';

/** Add 탭 — 메모 작성만 */
export function AddScreen({ includeTopInset = true }: { includeTopInset?: boolean }) {
  return (
    <MemoScreen title="Add" idleSubtitle="메모 작성 · 자동 저장" includeTopInset={includeTopInset} />
  );
}
