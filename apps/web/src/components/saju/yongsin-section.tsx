import type { CalculationResult, ChartAnalysis } from '@yeoksul/engine';

import { easySummary, yongsinReportOf, type YongsinReport } from '@/features/saju/yongsin-view';
import type { ViewMode } from '@/stores/view-mode-store';

import { EvidenceList } from './yongsin-evidence';
import { YongsinExpert } from './yongsin-expert';

/** '경계'(중화에 가까움)·'잠정 용신'(경계인데 기운 쪽으로 냄)·'판단 보류'(특수 구조) 표시 (FR-STR-03, FR-YS-05) */
function StatusTags({ report }: { report: YongsinReport }) {
  const { eokbu } = report.judgment.yongsin;
  const tags = [
    ...(report.judgment.strength.level === 'balanced' ? ['경계'] : []),
    ...(eokbu.status === 'decided' && eokbu.provisional ? ['잠정 용신'] : []),
    ...(eokbu.status === 'held' ? ['판단 보류'] : []),
  ];
  if (tags.length === 0) return null;
  return (
    <p className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded border border-dashed px-1.5 text-xs"
          data-yongsin-status={tag}
        >
          {tag}
        </span>
      ))}
    </p>
  );
}

/** 용신을 고르는 세부 규칙이 사람 검수 전 기본값임을 알린다 (T7.4) */
function AdvisoryNote() {
  return (
    <p className="text-xs text-muted-foreground" data-yongsin-advisory>
      용신·희신·기신을 고르는 세부 규칙은 역술인 검수를 받기 전의 기본값(자문 전 기본값)이에요.
    </p>
  );
}

/** 전문가 모드는 계산 과정 전체, 쉬운 모드는 접힌 근거 */
function YongsinDetail({ report, mode }: { report: YongsinReport; mode: ViewMode }) {
  if (mode === 'expert') return <YongsinExpert report={report} />;
  return (
    <details className="text-xs">
      <summary className="cursor-pointer text-muted-foreground">근거 보기</summary>
      <EvidenceList report={report} />
    </details>
  );
}

/**
 * 강약과 용신 (T3.9): 쉬운 모드는 요약 한 단락과 접힌 근거,
 * 전문가 모드는 득령·득지·득세 기여, 억부 역할, 조후, 관계 설명, 격국, 프로파일 비교.
 */
export function YongsinSection({
  result,
  analysis,
  mode,
}: {
  result: CalculationResult;
  analysis: ChartAnalysis;
  mode: ViewMode;
}) {
  const report = yongsinReportOf(result, analysis);
  return (
    <section aria-labelledby="yongsin-title" className="space-y-3">
      <h2 id="yongsin-title" className="font-semibold">
        강약과 용신
      </h2>
      <StatusTags report={report} />
      <p className="text-sm leading-relaxed" data-yongsin-summary>
        {easySummary(report).join(' ')}
      </p>
      <YongsinDetail report={report} mode={mode} />
      <AdvisoryNote />
    </section>
  );
}
