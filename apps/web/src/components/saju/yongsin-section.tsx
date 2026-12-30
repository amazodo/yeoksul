import type { CalculationResult, ChartAnalysis } from '@yeoksul/engine';

import { ScreenSection } from '@/components/layout/screen-section';
import { EASY_SECTION_GUIDES, SECTION_GUIDES } from '@/features/saju/section-guides';
import { plainYongsinOf } from '@/features/saju/yongsin-plain';
import { easySummary, yongsinReportOf, type YongsinReport } from '@/features/saju/yongsin-view';
import type { ViewMode } from '@/stores/view-mode-store';

import { EvidenceOnly } from './evidence-only';
import { SectionGuide } from './section-guide';
import { EvidenceList } from './yongsin-evidence';
import { YongsinExpert } from './yongsin-expert';
import { YongsinPlain } from './yongsin-plain';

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
 * 기신·구신 같은 이름과 고르는 법이 책마다 다르다는 것도 밝힌다 (T7.3 RV-001). 지금은 숨겨 둔다 (T17.1)
 */
function AdvisoryNote() {
  return (
    <p className="text-xs text-muted-foreground" data-yongsin-advisory>
      용신·희신·기신을 고르는 세부 규칙은 역술인 검수를 받기 전의 기본값(자문 전 기본값)이에요.
      기신·구신 같은 이름과 고르는 법은 책마다 조금씩 달라요.
    </p>
  );
}

/** 전문가 모드에 더하는 것: 판단 표시, 용어로 쓴 요약, 강약 기여부터 학파 비교까지의 표 */
function YongsinDetail({ report }: { report: YongsinReport }) {
  return (
    <div className="space-y-3 border-t border-primary/20 pt-5">
      <StatusTags report={report} />
      <p className="max-w-2xl text-pretty" data-yongsin-summary>
        {easySummary(report).join(' ')}
      </p>
      <YongsinExpert report={report} />
    </div>
  );
}

/** 강약과 용신 칸의 속성 */
interface YongsinSectionProps {
  readonly result: CalculationResult;
  readonly analysis: ChartAnalysis;
  readonly mode: ViewMode;
  /** 남반구 출생이면 조후 안내를 붙인다 */
  readonly southern?: boolean;
}

/**
 * 강약과 용신 (T3.9, T17.1): 쉬운 말로 내 힘과 도움이 되는 기운을 보이고,
 * 전문가 모드는 득령·득지·득세 기여, 억부 역할, 조후, 관계 설명, 격국, 프로파일 비교를 더한다.
 * 쉬운 모드는 칸 이름도 '나에게 맞는 기운'으로 부른다 (T20.1)
 */
export function YongsinSection({ result, analysis, mode, southern = false }: YongsinSectionProps) {
  const report = yongsinReportOf(result, analysis);
  const easy = mode === 'easy';
  const guides = easy ? EASY_SECTION_GUIDES : SECTION_GUIDES;
  return (
    <ScreenSection
      titleId="yongsin-title"
      title={easy ? '나에게 맞는 기운' : '강약과 용신'}
      note={<SectionGuide>{guides.yongsin}</SectionGuide>}
      wide
    >
      <div className="space-y-5">
        <YongsinPlain plain={plainYongsinOf(report, { southern, easy })} />
        {!easy && <YongsinDetail report={report} />}
        <EvidenceOnly>
          {easy && <EvidenceList report={report} />}
          <AdvisoryNote />
        </EvidenceOnly>
      </div>
    </ScreenSection>
  );
}
