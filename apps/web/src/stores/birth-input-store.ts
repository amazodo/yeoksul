import { create } from 'zustand';

import type { BirthFormResult } from '@/features/birth-form/schema';
import { timedCalculation, type TimedCalculation } from '@/features/saju/calculation';
import { setViewedPlace } from '@/features/saju/viewed-place';

import {
  calculationOptionsOf,
  onCalculationOptionsChange,
  useCalcSettingsStore,
} from './calc-settings-store';

/** 지금 보고 있는 사주 입력과 계산 결과 */
interface BirthInputState {
  /** 입력 폼을 통과한 사주 입력과 출생지 코드. 아직 없으면 null */
  readonly entry: BirthFormResult | null;
  /** entry를 지금 계산 설정으로 계산한 결과. 입력을 정하거나 설정을 바꿀 때 계산한다 */
  readonly calculation: TimedCalculation | null;
  readonly setEntry: (entry: BirthFormResult) => void;
  /** 입력을 비운다 ('기억한 내용 지우기', T18.4) */
  readonly clearEntry: () => void;
  /** 계산 설정이 바뀌었을 때 같은 입력을 다시 계산한다 (T2.6) */
  readonly recalculate: () => void;
}

/** 지금 계산 설정으로 계산한다 (궁합의 상대도 같은 설정을 쓴다, T10.5) */
export function calculateEntry(entry: BirthFormResult): TimedCalculation {
  return timedCalculation(entry.input, calculationOptionsOf(useCalcSettingsStore.getState()));
}

/**
 * 사주 입력 상태. 생년월일시·출생지는 민감 정보라 여기서는 메모리에만 두고 persist하지 않는다
 * (NFR-PRIV-01·02). '이 기기에 기억하기'를 켠 사람의 것만 remembered-entry-store가 따로 남긴다 (FR-IN-08).
 * 계산은 렌더링이 아니라 입력·설정을 정하는 동작에서 한다 (렌더링은 순수하게 둔다).
 */
export const useBirthInputStore = create<BirthInputState>()((set, get) => ({
  entry: null,
  calculation: null,
  setEntry: (entry) => {
    // 절입·경계·교운 시각을 이 출생지의 시계로 보여 준다 (T6.4)
    setViewedPlace(entry.input.place);
    set({ entry, calculation: calculateEntry(entry) });
  },
  clearEntry: () => {
    set({ entry: null, calculation: null });
  },
  recalculate: () => {
    const { entry } = get();
    if (entry !== null) set({ calculation: calculateEntry(entry) });
  },
}));

// 전문가 설정(또는 저장값 읽기)으로 계산 설정이 바뀌면 보고 있는 사주를 다시 계산한다
onCalculationOptionsChange(() => {
  useBirthInputStore.getState().recalculate();
});
