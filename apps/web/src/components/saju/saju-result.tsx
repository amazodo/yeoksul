'use client';

import type { CalculationResult } from '@yeoksul/engine';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { birthDateErrorMessage } from '@/features/birth-form/date-messages';
import { describeInput } from '@/features/saju/input-summary';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { useViewModeStore, type ViewMode } from '@/stores/view-mode-store';

import { BoundaryNotice } from './boundary-notice';
import { ElementBars } from './element-bars';
import { PillarChart } from './pillar-chart';
import { TracePanel } from './trace-panel';

/** 입력으로 돌아가는 단추 */
function BackToForm({ label }: { label: string }) {
  return (
    <Button asChild variant="outline" className="w-full sm:w-auto">
      <Link href="/">{label}</Link>
    </Button>
  );
}

/** 입력이 없을 때 (새로 고침하면 입력이 사라진다, NFR-PRIV-02) */
function NoInput() {
  return (
    <section className="space-y-4">
      <h1 className="text-xl font-bold">입력한 사주 정보가 없습니다</h1>
      <p className="text-sm leading-relaxed text-muted-foreground">
        입력값은 이 기기에 저장하지 않아서 새로 고침하면 지워집니다.
      </p>
      <BackToForm label="사주 입력하기" />
    </section>
  );
}

/** 원국표 영역: 원국표, 일간 표시 설명, 시각 모름 안내 (FR-CAL-12) */
function ChartSection({ result }: { result: CalculationResult }) {
  return (
    <section aria-labelledby="chart-title" className="space-y-2">
      <h2 id="chart-title" className="font-semibold">
        원국표
      </h2>
      <PillarChart pillars={result.pillars} />
      <p className="text-xs leading-relaxed text-muted-foreground">
        굵은 테두리는 일간(나를 나타내는 글자)입니다.
        {!result.hourKnown &&
          ' 시각을 몰라 시주는 판단하지 않고, 나머지 세 기둥은 그날 정오 기준입니다.'}
      </p>
    </section>
  );
}

/** 모드별 아래쪽: 전문가는 계산 과정, 쉬운 모드는 안내 한 줄 */
function ModeDetail({
  mode,
  result,
  elapsedMs,
}: {
  mode: ViewMode;
  result: CalculationResult;
  elapsedMs: number;
}) {
  if (mode === 'expert') return <TracePanel result={result} elapsedMs={elapsedMs} />;
  return (
    <p className="text-sm text-muted-foreground">
      전문가 모드로 바꾸면 계산 과정(표준시·진태양시·절입 시각)과 근거 자료 ID를 볼 수 있습니다.
    </p>
  );
}

/** 사주 결과 화면: 원국표, 경계 출생 안내, 오행 분포, 전문가 모드의 계산 과정 */
export function SajuResult() {
  const entry = useBirthInputStore((state) => state.entry);
  const mode = useViewModeStore((state) => state.mode);
  const calculation = useBirthInputStore((state) => state.calculation);
  if (entry === null || calculation === null) return <NoInput />;
  const { outcome, elapsedMs } = calculation;
  return (
    <div className="space-y-6" data-calc-ms={elapsedMs.toFixed(1)}>
      <header className="space-y-1">
        <h1 className="text-xl font-bold">사주 원국</h1>
        <p className="text-sm text-muted-foreground">{describeInput(entry.input)}</p>
      </header>
      {outcome.ok ? (
        <>
          <BoundaryNotice result={outcome.result} mode={mode} />
          <ChartSection result={outcome.result} />
          <ElementBars pillars={outcome.result.pillars} />
          <ModeDetail mode={mode} result={outcome.result} elapsedMs={elapsedMs} />
        </>
      ) : (
        <p className="text-sm text-destructive">{birthDateErrorMessage(outcome.error)}</p>
      )}
      <BackToForm label="입력 고치기" />
    </div>
  );
}
