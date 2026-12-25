import type { ChartAnalysis, FourPillars } from '@yeoksul/engine';

import { gongmangLines, letterUses, relationUses, stageUses } from '@/features/saju/reading';
import { structureLines } from '@/features/saju/summary';
import type { ViewMode } from '@/stores/view-mode-store';

import { TermGroup } from './term-note';

/** 합·충·형·파·해·공망 (FR-CHART-06·07) */
function RelationsBlock({ analysis, mode }: { analysis: ChartAnalysis; mode: ViewMode }) {
  const uses = relationUses(analysis);
  const gongmang = gongmangLines(analysis);
  const hasGongmang = analysis.gongmang.some((item) => item.positions.length > 0);
  const gongmangUse = { glossaryId: 'gongmang', where: gongmang };
  return (
    <div className="space-y-3">
      {uses.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          원국 안에 천간 합·충, 지지 합·충·형·파·해가 없습니다.
        </p>
      ) : (
        <TermGroup title="글자 사이의 관계 (합·충·형·파·해)" uses={uses} mode={mode} />
      )}
      {(hasGongmang || mode === 'expert') && (
        <TermGroup title="공망" uses={[gongmangUse]} mode={mode} />
      )}
    </div>
  );
}

/** 제목, 주제 풀이는 다른 칸에 있다는 안내, 셀 수 있는 구조 요약 */
function ReadingSummary({ pillars, analysis }: { pillars: FourPillars; analysis: ChartAnalysis }) {
  return (
    <>
      <div className="space-y-1">
        <h2 id="reading-title" className="font-semibold">
          원국 풀이
        </h2>
        <p className="text-xs leading-relaxed text-muted-foreground">
          글자와 관계의 뜻을 문헌의 용어 정의로 풀었습니다. 성격·재물·올해 운 같은 풀이는
          &apos;주제별 풀이&apos; 칸에 있습니다.
        </p>
      </div>
      <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed">
        {structureLines(pillars, analysis).map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </>
  );
}

/**
 * 원국 풀이 (T1.15): 셀 수 있는 구조 요약과, 글자·관계마다 출처 있는 용어 설명.
 * 성격·운세 같은 판단 문장은 규칙 카드로 조립한 '주제별 풀이' 칸에 있다 (T5.8, PRD 7.1).
 */
export function ChartReading({
  pillars,
  analysis,
  mode,
}: {
  pillars: FourPillars;
  analysis: ChartAnalysis;
  mode: ViewMode;
}) {
  return (
    <section aria-labelledby="reading-title" className="space-y-4">
      <ReadingSummary pillars={pillars} analysis={analysis} />
      <TermGroup title="글자의 뜻 (일간과 십신)" uses={letterUses(analysis)} mode={mode} />
      {mode === 'expert' && (
        <TermGroup title="12운성 (일간 기준)" uses={stageUses(analysis)} mode={mode} />
      )}
      <RelationsBlock analysis={analysis} mode={mode} />
    </section>
  );
}
