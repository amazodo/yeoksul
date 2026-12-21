import { create } from 'zustand';

import type { BirthFormResult } from '@/features/birth-form/schema';

/** 지금 보고 있는 사주 입력 */
interface BirthInputState {
  /** 입력 폼을 통과한 사주 입력과 출생지 코드. 아직 없으면 null */
  readonly entry: BirthFormResult | null;
  readonly setEntry: (entry: BirthFormResult) => void;
}

/**
 * 사주 입력 상태. 생년월일시·출생지는 민감 정보라 메모리에만 두고 persist하지 않는다
 * (NFR-PRIV-01·02). 새로 고침하면 사라지고, 화면 모드만 브라우저에 기억한다 (FR-MODE-02).
 */
export const useBirthInputStore = create<BirthInputState>()((set) => ({
  entry: null,
  setEntry: (entry) => {
    set({ entry });
  },
}));
