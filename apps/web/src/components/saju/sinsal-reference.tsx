import type { ChartAnalysis } from '@yeoksul/engine';

import { SECTION_TITLE_CLASS } from '@/components/layout/screen-section';
import { cn } from '@/lib/utils';
import { extendedSinsalUses, SINGLE_SOURCE_NOTICE, sinsalUses } from '@/features/saju/reading';
import { SECTION_GUIDES } from '@/features/saju/section-guides';
import type { ViewMode } from '@/stores/view-mode-store';

import { EvidenceOnly } from './evidence-only';
import { SectionGuide } from './section-guide';
import { TermGroup, TermNote } from './term-note';

/** 전문가 모드 '전체 신살': 신살 2군 (Q6, T2.3). 길어서 접어 두고 건수를 보여 준다 */
function ExtendedSinsal({ analysis }: { analysis: ChartAnalysis }) {
  const uses = extendedSinsalUses(analysis);
  return (
    <details className="space-y-2 border-t border-dashed pt-3" data-sinsal-group="2">
      <summary className="cursor-pointer">
        <h3 className="inline text-sm font-semibold">
          전체 신살 (2군) {String(analysis.extendedSinsal.length)}건
        </h3>
      </summary>
      <p className="pt-2 text-xs leading-relaxed text-muted-foreground">
        전체 신살(2군)은 책마다 표와 쓰임이 갈려 전문가 모드에서만 보여 줍니다.
        <EvidenceOnly>
          {' '}
          &lsquo;{SINGLE_SOURCE_NOTICE}&rsquo;은 산출표를 자료 한 곳에서만 확인했다는 뜻입니다.
        </EvidenceOnly>
      </p>
      {uses.length === 0 ? (
        <p className="text-sm text-muted-foreground">원국에 신살 2군이 없습니다.</p>
      ) : (
        <ul className="space-y-2">
          {uses.map((use) => (
            <TermNote key={use.glossaryId} use={use} mode="expert" />
          ))}
        </ul>
      )}
    </details>
  );
}

/** 신살 목록 또는 없다는 문장 */
function SinsalBody({ analysis, mode }: { analysis: ChartAnalysis; mode: ViewMode }) {
  const uses = sinsalUses(analysis);
  return (
    <div className="space-y-4 pt-4">
      <SectionGuide>{SECTION_GUIDES.sinsal}</SectionGuide>
      {uses.length === 0 ? (
        <p className="text-sm text-muted-foreground">원국에 신살 1군 8종이 없습니다.</p>
      ) : (
        <TermGroup title="원국의 신살" uses={uses} mode={mode} />
      )}
      {mode === 'expert' && <ExtendedSinsal analysis={analysis} />}
    </div>
  );
}

/** 참고 정보: 신살 1군, 전문가 모드는 2군까지 (FR-CHART-08). 쉬운 모드는 접어 둔다 */
export function SinsalReference({ analysis, mode }: { analysis: ChartAnalysis; mode: ViewMode }) {
  return (
    <section aria-labelledby="sinsal-title" className="border-t border-primary/30 pt-5 md:pt-8">
      <details open={mode === 'expert'}>
        <summary className="cursor-pointer">
          <h2 id="sinsal-title" className={cn(SECTION_TITLE_CLASS, 'inline')}>
            참고 정보: 신살{' '}
            {analysis.sinsal.length > 0 ? `${String(analysis.sinsal.length)}건` : ''}
          </h2>
        </summary>
        <SinsalBody analysis={analysis} mode={mode} />
      </details>
    </section>
  );
}
