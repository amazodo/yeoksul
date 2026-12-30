import {
  PILLAR_POSITIONS,
  type BoundaryNotice as BoundaryNoticeValue,
  type CalculationResult,
  type FourPillars,
  type PillarCandidate,
  type PillarPosition,
} from '@yeoksul/engine';

import { easyBoundaryAdvice, easyBoundaryText } from '@/features/saju/boundary-easy';
import { boundaryText, type BoundaryContext } from '@/features/saju/boundary-messages';
import { ganjiWords } from '@/features/saju/easy-chart';
import {
  BOUNDARY_LABELS,
  CHART_COLUMN_ORDER,
  EASY_PILLAR_LABELS,
  PILLAR_LABELS,
} from '@/features/saju/labels';
import type { ViewMode } from '@/stores/view-mode-store';

import { EvidenceOnly } from './evidence-only';

/** 소수 둘째 자리 (전문가 모드의 경계와의 차이) */
const MINUTE_DIGITS = 2;

/** 후보 한 줄에 쓰는 값 */
interface CandidateRowProps {
  readonly main: FourPillars;
  readonly candidate: PillarCandidate;
  readonly mode: ViewMode;
}

/** 기둥 하나의 이름과 글자. 쉬운 모드는 여덟 글자 표와 같은 말로 '날 보석·양' (T20.1) */
function pillarWords(pillars: FourPillars, position: PillarPosition, mode: ViewMode) {
  const ganji = pillars[position];
  if (mode === 'easy') {
    const text = ganji === null ? '모름' : ganjiWords(ganji);
    return { name: EASY_PILLAR_LABELS[position], text };
  }
  const text = ganji === null ? '모름' : `${ganji.stem}${ganji.branch}`;
  return { name: PILLAR_LABELS[position].slice(0, 1), text };
}

/** 후보 사주 한 줄: 지금 결과와 다른 기둥을 굵게 */
function CandidateRow({ main, candidate, mode }: CandidateRowProps) {
  const isEasy = mode === 'easy';
  const changed = (position: PillarPosition) =>
    candidate.pillars[position]?.index !== main[position]?.index;
  return (
    <li className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      {(isEasy ? PILLAR_POSITIONS : CHART_COLUMN_ORDER).map((position) => {
        const { name, text } = pillarWords(candidate.pillars, position, mode);
        return (
          <span
            key={position}
            className={changed(position) ? 'font-bold' : 'text-muted-foreground'}
          >
            <span className="text-xs">{name} </span>
            <span className={isEasy ? undefined : 'font-hanja text-lg'}>{text}</span>
            {changed(position) && <span className="sr-only"> (다름)</span>}
          </span>
        );
      })}
      {!isEasy && (
        <span className="text-xs text-muted-foreground">
          ← {BOUNDARY_LABELS[candidate.boundary]}
        </span>
      )}
    </li>
  );
}

/** 후보 목록의 제목 */
const CANDIDATE_TITLES: Readonly<Record<ViewMode, string>> = {
  easy: '달라지면 이렇게 돼요 (굵은 곳이 지금과 달라요)',
  expert: '가능한 다른 사주 (굵은 기둥이 지금 결과와 다름)',
};

/** 가능한 다른 사주 목록 (궁합 화면도 같이 쓴다) */
export function CandidateList({ result, mode }: { result: CalculationResult; mode: ViewMode }) {
  if (result.candidates.length === 0) return null;
  return (
    <div className="space-y-1.5">
      <h3 className="text-sm font-medium">{CANDIDATE_TITLES[mode]}</h3>
      <ul className="space-y-1">
        {result.candidates.map((candidate, index) => (
          <CandidateRow key={index} main={result.pillars} candidate={candidate} mode={mode} />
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
  const text = (mode === 'easy' ? easyBoundaryText : boundaryText)(notice, context);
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

/** 안내 칸의 제목 */
const NOTICE_TITLES: Readonly<Record<ViewMode, string>> = {
  easy: '태어난 때에 따라 사주가 달라질 수 있어요',
  expert: '경계 근처 출생 — 사주가 달라질 수 있습니다',
};

/** 경계 근처 출생 안내 (FR-CAL-11): 이유와 가능한 사주를 모두 보여 준다. 쉬운 모드는 쉬운 말로 (T18.9) */
export function BoundaryNotice({ result, mode }: { result: CalculationResult; mode: ViewMode }) {
  if (result.boundaries.length === 0) return null;
  const context = {
    hourKnown: result.hourKnown,
    timeApproximate: result.timeApproximate,
    placeReachMinutes: result.placeReachMinutes,
    jasiRule: result.options.jasiRule,
  };
  const advice = mode === 'easy' ? easyBoundaryAdvice(result.boundaries, context) : null;
  return (
    <section
      aria-labelledby="boundary-title"
      className="space-y-3 rounded-lg border border-notice-border bg-notice p-4"
    >
      <h2 id="boundary-title" className="font-semibold">
        {NOTICE_TITLES[mode]}
      </h2>
      <ul className="space-y-2 text-sm leading-relaxed">
        {result.boundaries.map((notice, index) => (
          <NoticeItem key={index} notice={notice} context={context} mode={mode} />
        ))}
      </ul>
      <CandidateList result={result} mode={mode} />
      {advice !== null && <p className="text-sm leading-relaxed">{advice}</p>}
    </section>
  );
}
