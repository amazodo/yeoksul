import type { CalculationResult, ChartAnalysis } from '@yeoksul/engine';

import { ScreenSection } from '@/components/layout/screen-section';
import { easySummary, yongsinReportOf, type YongsinReport } from '@/features/saju/yongsin-view';
import type { ViewMode } from '@/stores/view-mode-store';

import { EvidenceList } from './yongsin-evidence';
import { YongsinExpert } from './yongsin-expert';

/** '경계'(중화에 가까움)·'판단 보류'(특수 구조)·'잠정 용신'(경계에서 기운 쪽, 또는 보류한 사주를 보통으로 볼 때) 표시 (FR-STR-03, FR-YS-05) */
function StatusTags({ report }: { report: YongsinReport }) {
  const { eokbu } = report.judgment.yongsin;
  const tentative = eokbu.status === 'held' ? eokbu.tentative !== null : false;
  const provisional = eokbu.status === 'decided' && eokbu.provisional;
  const tags = [
    ...(report.judgment.strength.level === 'balanced' ? ['경계'] : []),
    ...(eokbu.status === 'held' ? ['판단 보류'] : []),
    ...(tentative || provisional ? ['잠정 용신'] : []),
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

/**
 * 용신을 고르는 세부 규칙이 사람 검수 전 기본값임을 알린다 (T7.4).
 * 기신·구신 같은 이름과 고르는 법이 책마다 다르다는 것도 밝힌다 (T7.3 RV-001)
 */
function AdvisoryNote() {
  return (
    <p className="text-xs text-muted-foreground" data-yongsin-advisory>
      용신·희신·기신을 고르는 세부 규칙은 역술인 검수를 받기 전의 기본값(자문 전 기본값)이에요.
      기신·구신 같은 이름과 고르는 법은 책마다 조금씩 달라요.
    </p>
  );
}

/** 남반구 출생: 조후는 옛 책의 북반구 계절로 본 값임을 알린다 (T7.3 RV-015) */
function SouthernNote() {
  return (
    <p className="text-xs text-muted-foreground" data-yongsin-southern>
      남반구 출생이라 실제 계절은 반대예요. 조후 용신은 옛 책대로 북반구 계절(태어난 달의 차고
      더움)로 본 값이에요.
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
  southern = false,
}: {
  result: CalculationResult;
  analysis: ChartAnalysis;
  mode: ViewMode;
  /** 남반구 출생이면 조후 안내를 붙인다 */
  southern?: boolean;
}) {
  const report = yongsinReportOf(result, analysis);
  return (
    <ScreenSection titleId="yongsin-title" title="강약과 용신" wide={mode === 'expert'}>
      <div className="space-y-3">
        <StatusTags report={report} />
        <p className="max-w-2xl text-pretty" data-yongsin-summary>
          {easySummary(report).join(' ')}
        </p>
        {southern && <SouthernNote />}
        <YongsinDetail report={report} mode={mode} />
        <AdvisoryNote />
      </div>
    </ScreenSection>
  );
}
