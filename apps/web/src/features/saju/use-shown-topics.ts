/**
 * 결과 화면에 보일 주제별 문단 (T5.7, T6.2). 주제별 풀이 칸과 내려받는 글이 같은 문단을 쓴다 (T17.3).
 */
import type { BirthInput, CalculationResult } from '@yeoksul/engine';
import { useMemo } from 'react';

import { withNextYear, withoutThisYear, withPickedYear } from '@/features/refine/display';
import { useRefinedTopics, type RefinedTopics } from '@/features/refine/use-refined-topics';
import { FEATURES, textModeOf } from '@/lib/feature-flags';
import { useCalcSettingsStore } from '@/stores/calc-settings-store';
import type { ViewMode } from '@/stores/view-mode-store';

import { interpretationOf } from './interpretation-view';
import type { LuckTimeline } from './use-luck-timeline';

/** 문단을 만들 재료: 계산 결과와 결과 화면이 함께 쓰는 운 시점 */
interface TopicSource {
  readonly input: BirthInput;
  readonly result: CalculationResult;
  readonly mode: ViewMode;
  readonly timeline: LuckTimeline;
}

/** 지금 연도가 아닌 한 해의 문단 (규칙 원문). 볼 해가 없으면 null */
function useYearTopics(
  { input, result, mode, timeline: { now } }: TopicSource,
  year: number | null,
) {
  const spouseStar = useCalcSettingsStore((state) => state.spouseStar);
  const reading = textModeOf(mode);
  return useMemo(
    () => (year === null ? null : interpretationOf(input, result, now, reading, year, spouseStar)),
    [input, result, now, reading, year, spouseStar],
  );
}

/**
 * 화면에 보일 문단. AI 다듬기는 켰을 때만(FEATURES.refine, T20.3) 지금 연도의 문단으로 한 번 부르고,
 * 다른 해를 고르면 운 문단만 그해 규칙 원문으로 바꾼다 (요청 수 제한·비용, FR-INT-05).
 * 12월부터 입춘까지는 다음 해의 운을 뒤에 붙인다. 고른 해가 다음 해면 되풀이하지 않는다 (T18.5)
 */
export function useShownTopics(source: TopicSource): RefinedTopics {
  const { input, result, mode, timeline } = source;
  const { now, currentYear, thisYear, nextYear, year } = timeline;
  const spouseStar = useCalcSettingsStore((state) => state.spouseStar);
  const reading = textModeOf(mode);
  const base = useMemo(
    () => interpretationOf(input, result, now, reading, currentYear ?? undefined, spouseStar),
    [input, result, now, reading, currentYear, spouseStar],
  );
  const picked = useYearTopics(source, year === currentYear ? null : year);
  const next = useYearTopics(source, nextYear === year ? null : nextYear);
  const refined = useRefinedTopics(base, FEATURES.refine && mode === 'easy');
  const called = thisYear === null ? withoutThisYear(refined.topics) : refined.topics;
  const shown = picked === null ? called : withPickedYear(called, picked);
  return { ...refined, topics: next === null ? shown : withNextYear(shown, next) };
}
