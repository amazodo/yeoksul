'use client';

import type { BirthInput, CalculationResult, UtcInstant } from '@yeoksul/engine';
import { useMemo, useState } from 'react';

import { useRefinedTopics } from '@/features/refine/use-refined-topics';
import { interpretationOf } from '@/features/saju/interpretation-view';
import type { ViewMode } from '@/stores/view-mode-store';

import { InterpretationTopic } from './interpretation-topic';

/** 모드별 머리말 */
const INTRO: Readonly<Record<ViewMode, string>> = {
  easy: "규칙 카드로 풀이한 문장이에요. 문단마다 '근거 보기'에서 근거 카드와 옛 책 자료를 볼 수 있어요.",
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

/**
 * 주제별 풀이 (T5.7 AI 대체, T5.8 화면): 성격 → 적성·직업 → 재물 → 관계 → 건강 관리 → 올해 운.
 * 쉬운 모드는 규칙 원문을 먼저 보이고 AI가 다듬어 검사를 통과한 주제만 바꾼다 (FR-INT-04·05, LCP 보호).
 * 근거는 쉬운 모드에서 접고 전문가 모드에서 펼친다 (FR-INT-03). 면책 문구는 화면 맨 아래 바닥글이 늘 보인다.
 */
export function InterpretationSection(props: {
  input: BirthInput;
  result: CalculationResult;
  mode: ViewMode;
}) {
  const { input, result, mode } = props;
  const [now] = useState<UtcInstant>(() => ({ epochMilliseconds: Date.now() }));
  const topics = useMemo(
    () => interpretationOf(input, result, now, mode),
    [input, result, now, mode],
  );
  const { topics: shown, state } = useRefinedTopics(topics, mode === 'easy');
  if (shown.length === 0) return null;
  return (
    <section aria-labelledby="interpretation-title" className="space-y-3" data-refine={state}>
      <SectionHead mode={mode} />
      {shown.map((topic) => (
        <InterpretationTopic
          key={`${topic.topic}-${String(topic.year)}`}
          topic={topic}
          mode={mode}
        />
      ))}
    </section>
  );
}
