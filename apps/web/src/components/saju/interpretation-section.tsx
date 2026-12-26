'use client';

import type { BirthInput, CalculationResult, UtcInstant } from '@yeoksul/engine';
import { useMemo } from 'react';

import { withPickedYear } from '@/features/refine/display';
import { useRefinedTopics, type RefinedTopics } from '@/features/refine/use-refined-topics';
import { interpretationOf } from '@/features/saju/interpretation-view';
import { useCalcSettingsStore } from '@/stores/calc-settings-store';
import type { ViewMode } from '@/stores/view-mode-store';

import { InterpretationTopic } from './interpretation-topic';

/**
 * 모드별 머리말. 쉬운 모드는 문단마다 나오는 '옛 책'과 '필요한 기운'·'꺼리는 기운'을 한 번 풀어 둔다
 * (T7.3 학습자 의견 RV-027·028)
 */
const INTRO: Readonly<Record<ViewMode, string>> = {
  easy: "규칙 카드로 풀이한 문장이에요. '옛 책'은 『자평진전』·『적천수』 같은 명리 고전이고, '필요한 기운'은 용신·희신, '꺼리는 기운'은 기신·구신이에요('강약과 용신' 칸). 문단마다 '근거 보기'에서 근거 카드와 옛 책 자료를 볼 수 있어요.",
  expert: '규칙 카드 원문 요약입니다. 문장마다 근거 카드 ID와 자료 ID를 붙였습니다.',
};

/** 칸 제목과 모드별 머리말 */
function SectionHead({ mode }: { mode: ViewMode }) {
  return (
    <div className="space-y-1">
      <h2 id="interpretation-title" className="font-semibold">
        주제별 풀이
      </h2>
      <p className="text-xs text-muted-foreground">{INTRO[mode]}</p>
    </div>
  );
}

/** 주제별 풀이 칸의 입력: 계산 결과와 결과 화면이 함께 쓰는 운 시점 (T6.2) */
interface SectionProps {
  readonly input: BirthInput;
  readonly result: CalculationResult;
  readonly mode: ViewMode;
  readonly now: UtcInstant;
  /** 지금이 든 사주 연도 */
  readonly currentYear: number | null;
  /** '운의 흐름'에서 고른 해 */
  readonly year: number | null;
}

/**
 * 화면에 보일 문단. AI 다듬기는 지금 연도의 문단으로 한 번만 부르고,
 * 다른 해를 고르면 운 문단만 그해 규칙 원문으로 바꾼다 (요청 수 제한·비용, FR-INT-05)
 */
function useShownTopics(props: SectionProps): RefinedTopics {
  const { input, result, mode, now, currentYear, year } = props;
  const spouseStar = useCalcSettingsStore((state) => state.spouseStar);
  const base = useMemo(
    () => interpretationOf(input, result, now, mode, currentYear ?? undefined, spouseStar),
    [input, result, now, mode, currentYear, spouseStar],
  );
  const picked = useMemo(
    () =>
      year === null || year === currentYear
        ? null
        : interpretationOf(input, result, now, mode, year, spouseStar),
    [input, result, now, mode, currentYear, year, spouseStar],
  );
  const refined = useRefinedTopics(base, mode === 'easy');
  return picked === null ? refined : { ...refined, topics: withPickedYear(refined.topics, picked) };
}

/**
 * 주제별 풀이 (T5.7 AI 대체, T5.8 화면): 성격 → 적성·직업 → 재물 → 관계 → 건강 관리 → 운.
 * 쉬운 모드는 규칙 원문을 먼저 보이고 AI가 다듬어 검사를 통과한 주제만 바꾼다 (FR-INT-04·05, LCP 보호).
 * 운 문단은 '운의 흐름'에서 고른 해를 따른다 (T6.2). 근거는 쉬운 모드에서 접고 전문가 모드에서 펼친다
 * (FR-INT-03). 면책 문구는 화면 맨 아래 바닥글이 늘 보인다.
 */
export function InterpretationSection(props: SectionProps) {
  const { mode, currentYear } = props;
  const { topics: shown, state } = useShownTopics(props);
  if (shown.length === 0) return null;
  return (
    <section aria-labelledby="interpretation-title" className="space-y-3" data-refine={state}>
      <SectionHead mode={mode} />
      {shown.map((topic) => (
        <InterpretationTopic
          key={`${topic.topic}-${String(topic.year)}`}
          topic={topic}
          mode={mode}
          currentYear={currentYear}
        />
      ))}
    </section>
  );
}
