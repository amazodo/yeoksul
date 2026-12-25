'use client';

import type { BirthInput, CalculationResult, UtcInstant } from '@yeoksul/engine';
import { useMemo, useState } from 'react';

import { useRefinedTopics } from '@/features/refine/use-refined-topics';
import { interpretationOf } from '@/features/saju/interpretation-view';
import type { DisplayTopic } from '@/features/refine/display';
import type { ViewMode } from '@/stores/view-mode-store';

/** 주제 문단 하나 (data-source: ai 다듬은 글 · rule 규칙 원문) */
function TopicParagraph({ topic }: { topic: DisplayTopic }) {
  return (
    <article className="space-y-1" data-topic={topic.topic} data-source={topic.source}>
      <h3 className="text-sm font-semibold">
        {topic.year === null ? topic.title : `${topic.title} (${String(topic.year)}년)`}
      </h3>
      <p className="text-sm leading-relaxed">
        {topic.sentences.map((sentence) => sentence.text).join(' ')}
      </p>
    </article>
  );
}

/**
 * 주제별 풀이 (T5.7): 쉬운 모드는 AI가 다듬은 글을 받아 검사를 통과한 주제만 바꾸고,
 * 그 전이나 실패하면 규칙 원문을 보인다 (FR-INT-04·05). 전문가 모드는 규칙 원문만.
 * 근거 보기·빈 주제 안내·면책은 T5.8에서 붙인다.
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
  const shown = useRefinedTopics(topics, mode === 'easy').filter(
    (topic) => topic.sentences.length > 0,
  );
  if (shown.length === 0) return null;
  return (
    <section aria-labelledby="interpretation-title" className="space-y-3">
      <h2 id="interpretation-title" className="font-semibold">
        주제별 풀이
      </h2>
      {shown.map((topic) => (
        <TopicParagraph key={`${topic.topic}-${String(topic.year)}`} topic={topic} />
      ))}
    </section>
  );
}
