import type { ChartAnalysis, FourPillars } from '@yeoksul/engine';

import { ScreenSection } from '@/components/layout/screen-section';
import { gongmangLines, letterUses, relationUses, stageUses } from '@/features/saju/reading';
import { SECTION_GUIDES } from '@/features/saju/section-guides';
import { structureLines } from '@/features/saju/summary';

import { SectionGuide } from './section-guide';
import { TermGroup } from './term-note';

/** 합·충·형·파·해·공망 (FR-CHART-06·07) */
function RelationsBlock({ analysis }: { analysis: ChartAnalysis }) {
  const uses = relationUses(analysis);
  const gongmang = gongmangLines(analysis);
  const gongmangUse = { glossaryId: 'gongmang', where: gongmang };
  return (
    <div className="space-y-7">
      {uses.length === 0 ? (
        <p className="text-muted-foreground">
          원국 안에 천간 합·충, 지지 합·충·형·파·해가 없습니다.
        </p>
      ) : (
        <TermGroup title="글자 사이의 관계 (합·충·형·파·해)" uses={uses} />
      )}
      <TermGroup title="공망" uses={[gongmangUse]} />
    </div>
  );
}

/** 셀 수 있는 구조 요약 */
function ReadingSummary({ pillars, analysis }: { pillars: FourPillars; analysis: ChartAnalysis }) {
  return (
    <ul className="list-disc space-y-1 pl-5">
      {structureLines(pillars, analysis).map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  );
}

/**
 * 전문가 모드의 원국 풀이 (T1.15): 셀 수 있는 구조 요약과, 글자·관계마다 용어 설명.
 * 성격·운세 같은 판단 문장은 규칙 카드로 조립한 '주제별 풀이' 칸에 있다 (T5.8, PRD 7.1).
 */
export function ChartReading({
  pillars,
  analysis,
}: {
  pillars: FourPillars;
  analysis: ChartAnalysis;
}) {
  return (
    <ScreenSection
      titleId="reading-title"
      title="원국 풀이"
      note={<SectionGuide>{SECTION_GUIDES.reading}</SectionGuide>}
      wide
    >
      <div className="space-y-7">
        <ReadingSummary pillars={pillars} analysis={analysis} />
        <TermGroup title="글자의 뜻 (일간과 십신)" uses={letterUses(analysis)} />
        <TermGroup title="12운성 (일간 기준)" uses={stageUses(analysis)} />
        <RelationsBlock analysis={analysis} />
      </div>
    </ScreenSection>
  );
}
