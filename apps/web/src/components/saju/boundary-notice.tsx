import type {
  BoundaryNotice as BoundaryNoticeValue,
  CalculationResult,
  FourPillars,
  PillarCandidate,
  PillarPosition,
} from '@yeoksul/engine';

import { boundaryText, type BoundaryContext } from '@/features/saju/boundary-messages';
import { BOUNDARY_LABELS, CHART_COLUMN_ORDER, PILLAR_LABELS } from '@/features/saju/labels';
import type { ViewMode } from '@/stores/view-mode-store';

import { EvidenceOnly } from './evidence-only';

/** 소수 둘째 자리 (전문가 모드의 경계와의 차이) */
const MINUTE_DIGITS = 2;

/** 후보 사주 한 줄: 지금 결과와 다른 기둥을 굵게 */
function CandidateRow({ main, candidate }: { main: FourPillars; candidate: PillarCandidate }) {
  const changed = (position: PillarPosition) =>
    candidate.pillars[position]?.index !== main[position]?.index;
  return (
    <li className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      {CHART_COLUMN_ORDER.map((position) => {
        const ganji = candidate.pillars[position];
        const text = ganji === null ? '모름' : `${ganji.stem}${ganji.branch}`;
        return (
          <span
            key={position}
            className={changed(position) ? 'font-bold' : 'text-muted-foreground'}
          >
            <span className="text-xs">{PILLAR_LABELS[position].slice(0, 1)} </span>
            <span className="font-hanja text-lg">{text}</span>
            {changed(position) && <span className="sr-only"> (다름)</span>}
          </span>
        );
      })}
      <span className="text-xs text-muted-foreground">← {BOUNDARY_LABELS[candidate.boundary]}</span>
    </li>
  );
}

/** 가능한 다른 사주 목록 (궁합 화면도 같이 쓴다) */
export function CandidateList({ result }: { result: CalculationResult }) {
  if (result.candidates.length === 0) return null;
  return (
    <div className="space-y-1.5">
      <h3 className="text-sm font-medium">가능한 다른 사주 (굵은 기둥이 지금 결과와 다름)</h3>
      <ul className="space-y-1">
        {result.candidates.map((candidate, index) => (
          <CandidateRow key={index} main={result.pillars} candidate={candidate} />
        ))}
      </ul>
    </div>
  );
}

/** 안내 한 건. 전문가 모드는 경계와의 차이(분)와 근거 자료 ID를 덧붙인다 */
function NoticeItem({
  notice,
  context,
  mode,
}: {
  notice: BoundaryNoticeValue;
  context: BoundaryContext;
  mode: ViewMode;
}) {
  const text = boundaryText(notice, context);
  return (
    <li>
      <strong>{text.title}</strong> {text.body}
      {mode === 'expert' && (
        <span className="block text-xs text-muted-foreground">
          경계와 {notice.minutesFromBoundary.toFixed(MINUTE_DIGITS)}분
          {notice.sources.length > 0 && (
            <EvidenceOnly> · 자료 {notice.sources.join(', ')}</EvidenceOnly>
          )}
        </span>
      )}
    </li>
  );
}

/** 경계 근처 출생 안내 (FR-CAL-11): 이유와 가능한 사주를 모두 보여 준다 */
export function BoundaryNotice({ result, mode }: { result: CalculationResult; mode: ViewMode }) {
  if (result.boundaries.length === 0) return null;
  const context = {
    hourKnown: result.hourKnown,
    timeApproximate: result.timeApproximate,
    jasiRule: result.options.jasiRule,
  };
  return (
    <section
      aria-labelledby="boundary-title"
      className="space-y-3 rounded-lg border border-notice-border bg-notice p-4"
    >
      <h2 id="boundary-title" className="font-semibold">
        경계 근처 출생 — 사주가 달라질 수 있습니다
      </h2>
      <ul className="space-y-2 text-sm leading-relaxed">
        {result.boundaries.map((notice, index) => (
          <NoticeItem key={index} notice={notice} context={context} mode={mode} />
        ))}
      </ul>
      <CandidateList result={result} />
    </section>
  );
}
