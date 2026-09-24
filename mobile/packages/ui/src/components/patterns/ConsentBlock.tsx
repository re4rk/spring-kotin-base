import type { ReactNode } from 'react';

import { Section } from './Section';
import { ConsentRow } from './ConsentRow';

export type ConsentBlockKind = 'required' | 'optional';

export type ConsentBlockProps = {
  kind: ConsentBlockKind;
  footer?: string;
  /** 필수 동의 블록 상단 「전체 동의」 */
  agreeAll?: {
    checked: boolean;
    onCheckedChange: (next: boolean) => void;
  };
  children: ReactNode;
};

const TITLES: Record<ConsentBlockKind, string> = {
  required: '필수 동의',
  optional: '선택 동의',
};

const DEFAULT_FOOTERS: Partial<Record<ConsentBlockKind, string>> = {
  required: '필수 항목에 모두 동의해야 가입할 수 있습니다.',
  optional: '선택 항목은 동의하지 않아도 서비스를 이용할 수 있습니다.',
};

/** 필수 · 선택 약관 묶음 — grouped `Section` + 선택적 전체 동의 */
export function ConsentBlock({ kind, footer, agreeAll, children }: ConsentBlockProps) {
  const sectionFooter = footer ?? DEFAULT_FOOTERS[kind];

  return (
    <Section appearance="grouped" title={TITLES[kind]} footer={sectionFooter}>
      {agreeAll ? (
        <ConsentRow
          label="전체 동의"
          checked={agreeAll.checked}
          onCheckedChange={agreeAll.onCheckedChange}
        />
      ) : null}
      {children}
    </Section>
  );
}
