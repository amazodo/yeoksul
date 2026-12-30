'use client';

import { ScreenSection } from '@/components/layout/screen-section';
import type { DisplayTopic } from '@/features/refine/display';
import type { RefinedTopics } from '@/features/refine/use-refined-topics';
import { moveYearsOf } from '@/features/saju/career-base';
import { topicHeadingOf } from '@/features/saju/interpretation-view';
import type { LuckContext } from '@/features/saju/luck-view';
import type { MomentReading } from '@/features/saju/moment-luck';
import { NEXT_YEAR_ANCHOR } from '@/features/saju/result-sections';
import { yearNoteOf } from '@/features/saju/saju-year';
import { SECTION_GUIDES } from '@/features/saju/section-guides';
import { topicBaseOf } from '@/features/saju/topic-base';
import type { LuckTimeline } from '@/features/saju/use-luck-timeline';
import type { ViewMode } from '@/stores/view-mode-store';

import { InterpretationTopic } from './interpretation-topic';
import { MomentTopic } from './moment-topic';
import { SectionGuide } from './section-guide';

interface InterpretationProps {
  readonly shown: RefinedTopics;
  readonly moments: readonly MomentReading[];
  readonly luck: LuckContext;
  readonly mode: ViewMode;
  /** 고른 해, '올해'라고 부를 해, 함께 보일 다음 해 */
  readonly timeline: LuckTimeline;
}

/** 뒤에 붙인 다음 해의 운이면 따로 쓸 제목과 id (T18.5) */
function nextYearName(topic: DisplayTopic, { year, thisYear, nextYear }: LuckTimeline) {
  if (topic.topic !== 'year' || topic.year !== nextYear || year === nextYear) return undefined;
  return { id: NEXT_YEAR_ANCHOR, heading: topicHeadingOf(topic, thisYear) };
}

/** 쉬운 모드: 보는 법에 따라 갈리는 풀이가 있으면 끝에 한 번만 알린다 (FR-INT-07, T20.1) */
function SchoolNote({ shown, mode }: Pick<InterpretationProps, 'shown' | 'mode'>) {
  const varies = shown.topics.some((topic) => topic.sentences.some((item) => item.schoolDependent));
  if (mode !== 'easy' || !varies) return null;
  return (
    <p className="text-sm text-muted-foreground" data-school-note>
      사주는 보는 법이 여러 가지라, 다른 곳에서 보면 조금 다르게 풀 수도 있어요.
    </p>
  );
}

/** 오늘과 이번 달, 그다음 주제들 */
function ReadingList({ shown, moments, luck, mode, timeline }: InterpretationProps) {
  const moveYears = moveYearsOf(timeline);
  return (
    <div className="space-y-7 md:space-y-9">
      {moments.map((reading) => (
        <MomentTopic key={reading.span} reading={reading} mode={mode} />
      ))}
      {shown.topics.map((topic) => (
        <InterpretationTopic
          key={`${topic.topic}-${String(topic.year)}`}
          topic={topic}
          base={topicBaseOf(luck, topic.topic, topic.year, moveYears)}
          mode={mode}
          thisYear={timeline.thisYear}
          note={yearNoteOf(topic.year, timeline)}
          named={nextYearName(topic, timeline)}
        />
      ))}
      <SchoolNote shown={shown} mode={mode} />
    </div>
  );
}

/**
 * 주제별 풀이 (T5.7 AI 대체, T5.8 화면, T17.2): 오늘의 운과 이번 달의 운을 맨 앞에 두고,
 * 성격 → 적성·직업 → 재물 → 관계 → 건강 관리 → 올해 운을 잇는다.
 * 성격 말고는 어느 사주에나 있는 기본 풀이를 앞에 둔다 (T17.5·T18.6, AI로 다듬지 않는다).
 * AI 다듬기를 켜면(FEATURES.refine) 쉬운 모드는 규칙 원문을 먼저 보이고 AI가 다듬어 검사를 통과한 주제만 바꾼다 (FR-INT-04·05, LCP 보호).
 * 올해 운은 '운의 흐름'에서 고른 해를 따르고 (T6.2), 12월부터 입춘까지는 다음 해의 운을 뒤에 붙인다 (T18.5). 면책 문구는 화면 맨 아래 바닥글이 늘 보인다.
 */
export function InterpretationSection(props: InterpretationProps) {
  return (
    <ScreenSection
      titleId="interpretation-title"
      title="주제별 풀이"
      note={<SectionGuide>{SECTION_GUIDES.interpretation}</SectionGuide>}
      data-refine={props.shown.state}
    >
      <ReadingList {...props} />
    </ScreenSection>
  );
}
