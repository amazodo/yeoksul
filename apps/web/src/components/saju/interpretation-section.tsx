'use client';

import { ScreenSection } from '@/components/layout/screen-section';
import type { RefinedTopics } from '@/features/refine/use-refined-topics';
import { SECTION_GUIDES } from '@/features/saju/section-guides';
import type { ViewMode } from '@/stores/view-mode-store';

import { InterpretationTopic } from './interpretation-topic';
import { SectionGuide } from './section-guide';

/**
 * 주제별 풀이 (T5.7 AI 대체, T5.8 화면): 성격 → 적성·직업 → 재물 → 관계 → 건강 관리 → 올해 운.
 * 쉬운 모드는 규칙 원문을 먼저 보이고 AI가 다듬어 검사를 통과한 주제만 바꾼다 (FR-INT-04·05, LCP 보호).
 * 올해 운은 '운의 흐름'에서 고른 해를 따른다 (T6.2). 면책 문구는 화면 맨 아래 바닥글이 늘 보인다.
 */
export function InterpretationSection(props: {
  shown: RefinedTopics;
  mode: ViewMode;
  /** 지금이 든 사주 연도 */
  currentYear: number | null;
}) {
  const { shown, mode, currentYear } = props;
  return (
    <ScreenSection
      titleId="interpretation-title"
      title="주제별 풀이"
      note={<SectionGuide>{SECTION_GUIDES.interpretation}</SectionGuide>}
      data-refine={shown.state}
    >
      <div className="space-y-7 md:space-y-9">
        {shown.topics.map((topic) => (
          <InterpretationTopic
            key={`${topic.topic}-${String(topic.year)}`}
            topic={topic}
            mode={mode}
            currentYear={currentYear}
          />
        ))}
      </div>
    </ScreenSection>
  );
}
