import type { CalculationResult } from '@yeoksul/engine';
import { getSchoolProfile } from '@yeoksul/knowledge';

import { JASI_RULE_LABELS, TRUE_SOLAR_TIME_LABELS } from '@/features/saju/labels';
import { traceRows, type TraceRow } from '@/features/saju/trace-rows';

/** 계산 시간 표시 자릿수 */
const DURATION_DIGITS = 1;

/** 적용 옵션 한 줄 (PRD 6.2: 기본 설정과 다르면 표시) */
function OptionsLine({ result }: { result: CalculationResult }) {
  const { options } = result;
  const profile = getSchoolProfile(options.profileId);
  const changed = options.overridden.length > 0 ? ' · 기본 설정과 다름' : '';
  return (
    <p className="text-sm text-muted-foreground">
      {profile.title} · 자시 {JASI_RULE_LABELS[options.jasiRule]} · 진태양시{' '}
      {TRUE_SOLAR_TIME_LABELS[options.trueSolarTime]}
      {changed}
    </p>
  );
}

/** 단계 한 줄: 이름, 값, 근거 자료 ID */
function TraceItem({ row, index }: { row: TraceRow; index: number }) {
  return (
    <li className="grid gap-0.5 px-3 py-2 sm:grid-cols-[8rem_1fr] sm:gap-3">
      <span className="text-sm font-medium">
        {index + 1}. {row.title}
      </span>
      <span className="text-sm break-words">
        {row.value}
        {row.sources.length > 0 && (
          <span className="ml-1 text-xs text-muted-foreground">[{row.sources.join(', ')}]</span>
        )}
      </span>
    </li>
  );
}

/** 계산 과정 (전문가 모드, FR-CAL-13): 보정 단계별 시각, 적용 절기·절입 시각, 근거 자료 ID */
export function TracePanel({
  result,
  elapsedMs,
}: {
  result: CalculationResult;
  elapsedMs: number;
}) {
  return (
    <section aria-labelledby="trace-title" className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-2">
        <h2 id="trace-title" className="font-semibold">
          계산 과정
        </h2>
        <span className="text-xs text-muted-foreground">
          이 브라우저에서 {elapsedMs.toFixed(DURATION_DIGITS)}ms에 계산
        </span>
      </div>
      <OptionsLine result={result} />
      <ol className="divide-y rounded-lg border bg-card">
        {traceRows(result.trace).map((row, index) => (
          <TraceItem key={row.step} row={row} index={index} />
        ))}
      </ol>
    </section>
  );
}
