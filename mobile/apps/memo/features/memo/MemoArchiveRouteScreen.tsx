import { MemoScreen } from './MemoScreen';

export function MemoArchiveRouteScreen({
  includeTopInset = true,
}: {
  includeTopInset?: boolean;
}) {
  return (
    <MemoScreen
      title="Archive"
      idleSubtitle="저장된 메모 · 자동 저장"
      includeTopInset={includeTopInset}
    />
  );
}
