import { create } from 'zustand';

import type { BirthFormResult } from '@/features/birth-form/schema';
import { timedCalculation, type TimedCalculation } from '@/features/saju/calculation';

/** 지금 보고 있는 사주 입력과 계산 결과 */
interface BirthInputState {
  /** 입력 폼을 통과한 사주 입력과 출생지 코드. 아직 없으면 null */
  readonly entry: BirthFormResult | null;
  /** entry로 계산한 결과. 입력을 정할 때 한 번 계산한다 */
  readonly calculation: TimedCalculation | null;
  readonly setEntry: (entry: BirthFormResult) => void;
}

/**
 * 사주 입력 상태. 생년월일시·출생지는 민감 정보라 메모리에만 두고 persist하지 않는다
 * (NFR-PRIV-01·02). 새로 고침하면 사라지고, 화면 모드만 브라우저에 기억한다 (FR-MODE-02).
 * 계산은 렌더링이 아니라 입력을 정하는 이 동작에서 한다 (렌더링은 순수하게 둔다).
 */
export const useBirthInputStore = create<BirthInputState>()((set) => ({
  entry: null,
  calculation: null,
  setEntry: (entry) => {
    set({ entry, calculation: timedCalculation(entry.input) });
  },
}));
