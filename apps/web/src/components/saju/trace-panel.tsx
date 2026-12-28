import type { CalculationResult } from '@yeoksul/engine';

import { ScreenSection } from '@/components/layout/screen-section';
import { traceRows, type TraceRow } from '@/features/saju/trace-rows';

import { EvidenceOnly } from './evidence-only';

/** 계산 시간 표시 자릿수 */
const DURATION_DIGITS = 1;

/** 단계 한 줄: 이름과 값 (자료 ID는 숨겨 둔다, T17.1) */
function TraceItem({ row, index }: { row: TraceRow; index: number }) {
  return (
    <li className="grid gap-0.5 py-2.5 sm:grid-cols-[8rem_1fr] sm:gap-3">
      <span className="text-sm font-medium">
        {index + 1}. {row.title}
      </span>
      <span className="text-sm break-words">
        {row.value}
        {row.sources.length > 0 && (
          <EvidenceOnly>
            <span className="ml-1 text-xs text-muted-foreground">[{row.sources.join(', ')}]</span>
          </EvidenceOnly>
        )}
      </span>
    </li>
  );
}

/** 계산 과정 (전문가 모드, FR-CAL-13): 보정 단계별 시각, 적용 절기·절입 시각 */
export function TracePanel({
  result,
  elapsedMs,
}: {
  result: CalculationResult;
  elapsedMs: number;
}) {
  return (
    <ScreenSection
      titleId="trace-title"
      title="계산 과정"
      note={`이 브라우저에서 ${elapsedMs.toFixed(DURATION_DIGITS)}ms에 계산`}
      wide
    >
      <ol className="divide-y border-y">
        {traceRows(result.trace).map((row, index) => (
          <TraceItem key={row.step} row={row} index={index} />
        ))}
      </ol>
    </ScreenSection>
  );
}
