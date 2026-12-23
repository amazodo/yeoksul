import type { ChartAnalysis } from '@yeoksul/engine';

import { sinsalUses } from '@/features/saju/reading';
import type { ViewMode } from '@/stores/view-mode-store';

import { TermGroup } from './term-note';

/** 신살 목록 또는 없다는 문장 */
function SinsalBody({ analysis, mode }: { analysis: ChartAnalysis; mode: ViewMode }) {
  const uses = sinsalUses(analysis);
  return (
    <div className="space-y-2 pt-2">
      <p className="text-xs leading-relaxed text-muted-foreground">
        신살은 핵심 해석과 분리된 참고 정보입니다. 기본 프로파일은 일간·일지 기준이고 연간·연지
        기준을 함께 보여 줍니다.
      </p>
      {uses.length === 0 ? (
        <p className="text-sm text-muted-foreground">원국에 신살 1군 8종이 없습니다.</p>
      ) : (
        <TermGroup title="원국의 신살" uses={uses} mode={mode} />
      )}
    </div>
  );
}

/** 참고 정보: 신살 1군 (FR-CHART-08). 쉬운 모드는 접어 둔다 */
export function SinsalReference({ analysis, mode }: { analysis: ChartAnalysis; mode: ViewMode }) {
  return (
    <section aria-labelledby="sinsal-title" className="rounded-lg border border-dashed p-3">
      <details open={mode === 'expert'}>
        <summary className="cursor-pointer">
          <h2 id="sinsal-title" className="inline font-semibold">
            참고 정보: 신살{' '}
            {analysis.sinsal.length > 0 ? `${String(analysis.sinsal.length)}건` : ''}
          </h2>
        </summary>
        <SinsalBody analysis={analysis} mode={mode} />
      </details>
    </section>
  );
}
