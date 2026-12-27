/**
 * 궁합 상대의 입력 상태 (T10.5, FR-GH-01·09). 내 입력(birth-input-store)과 따로 둔다.
 * 다른 사람의 개인정보라 메모리에만 두고 persist하지 않는다. 새로 고치면 사라진다.
 * 결과 화면의 시계(viewed-place)는 내 출생지를 따르므로 상대를 넣어도 바꾸지 않는다.
 */
import { create } from 'zustand';

import type { BirthFormResult } from '@/features/birth-form/schema';
import type { TimedCalculation } from '@/features/saju/calculation';

import { calculateEntry } from './birth-input-store';
import { onCalculationOptionsChange } from './calc-settings-store';

/** 상대의 입력과 계산 결과 */
interface PartnerState {
  /** 입력 폼을 통과한 상대의 입력. 아직 없으면 null */
  readonly entry: BirthFormResult | null;
  /** 지금 계산 설정으로 계산한 결과 (두 사람 모두 같은 설정) */
  readonly calculation: TimedCalculation | null;
  readonly setEntry: (entry: BirthFormResult) => void;
  /** 계산 설정이 바뀌었을 때 같은 입력을 다시 계산한다 */
  readonly recalculate: () => void;
}

/** 상대의 입력 상태 */
export const usePartnerStore = create<PartnerState>()((set, get) => ({
  entry: null,
  calculation: null,
  setEntry: (entry) => {
    set({ entry, calculation: calculateEntry(entry) });
  },
  recalculate: () => {
    const { entry } = get();
    if (entry !== null) set({ calculation: calculateEntry(entry) });
  },
}));

// 내 사주와 다른 설정으로 견주지 않게, 설정이 바뀌면 상대도 다시 계산한다
onCalculationOptionsChange(() => {
  usePartnerStore.getState().recalculate();
});
