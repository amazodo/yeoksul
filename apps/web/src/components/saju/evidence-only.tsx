import type { ReactNode } from 'react';

import { FEATURES } from '@/lib/feature-flags';

/** 근거로 보이는 것(책 이름, 카드 ID, 자료 ID). 지금은 숨겨 둔다 (T17.1, lib/feature-flags.ts) */
export function EvidenceOnly({ children }: { children: ReactNode }) {
  return FEATURES.evidence ? children : null;
}
