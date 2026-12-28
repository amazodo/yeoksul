/**
 * 결과 화면에 보일 주제별 문단 (T5.7, T6.2). 주제별 풀이 칸과 내려받는 글이 같은 문단을 쓴다 (T17.3).
 */
import type { BirthInput, CalculationResult } from '@yeoksul/engine';
import { useMemo } from 'react';

import { withPickedYear } from '@/features/refine/display';
import { useRefinedTopics, type RefinedTopics } from '@/features/refine/use-refined-topics';
import { readingModeOf } from '@/lib/feature-flags';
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

/**
 * 화면에 보일 문단. AI 다듬기는 지금 연도의 문단으로 한 번만 부르고,
 * 다른 해를 고르면 운 문단만 그해 규칙 원문으로 바꾼다 (요청 수 제한·비용, FR-INT-05)
 */
export function useShownTopics({ input, result, mode, timeline }: TopicSource): RefinedTopics {
  const { now, currentYear, year } = timeline;
  const spouseStar = useCalcSettingsStore((state) => state.spouseStar);
  const reading = readingModeOf(mode);
  const base = useMemo(
    () => interpretationOf(input, result, now, reading, currentYear ?? undefined, spouseStar),
    [input, result, now, reading, currentYear, spouseStar],
  );
  const picked = useMemo(
    () =>
      year === null || year === currentYear
        ? null
        : interpretationOf(input, result, now, reading, year, spouseStar),
    [input, result, now, reading, currentYear, year, spouseStar],
  );
  const refined = useRefinedTopics(base, mode === 'easy');
  return picked === null ? refined : { ...refined, topics: withPickedYear(refined.topics, picked) };
}
