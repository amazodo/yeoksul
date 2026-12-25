'use client';

import {
  analyzeChart,
  type BirthInput,
  type CalculationResult,
  type ChartAnalysis,
} from '@yeoksul/engine';
import { getSchoolProfile } from '@yeoksul/knowledge';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { birthDateErrorMessage } from '@/features/birth-form/date-messages';
import { describeInput } from '@/features/saju/input-summary';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { useViewModeStore, type ViewMode } from '@/stores/view-mode-store';

import { AppliedSettingsLine } from './applied-settings-line';
import { BoundaryNotice } from './boundary-notice';
import { CalcSettingsPanel } from './calc-settings-panel';
import { ChartReading } from './chart-reading';
import { ElementBars } from './element-bars';
import { InterpretationSection } from './interpretation-section';
import { LuckSection } from './luck-section';
import { PillarChart } from './pillar-chart';
import { SinsalReference } from './sinsal-reference';
import { TracePanel } from './trace-panel';
import { YongsinSection } from './yongsin-section';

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
function ChartSection({
  result,
  analysis,
  mode,
}: {
  result: CalculationResult;
  analysis: ChartAnalysis;
  mode: ViewMode;
}) {
  return (
    <section aria-labelledby="chart-title" className="space-y-2">
      <h2 id="chart-title" className="font-semibold">
        원국표
      </h2>
      <PillarChart pillars={result.pillars} analysis={analysis} mode={mode} />
      <p className="text-xs leading-relaxed text-muted-foreground">
        굵은 테두리는 일간(나를 나타내는 글자)입니다.
        {mode === 'expert' && ' 지지의 십신은 정기 기준, 12운성은 일간 기준입니다.'}
        {!result.hourKnown &&
          ' 시각을 몰라 시주는 판단하지 않고, 나머지 세 기둥은 그날 정오 기준입니다.'}
        {result.timeApproximate &&
          ' 시각을 대략(±10분)으로 넣어, 시진·자시·절입 경계에서 10분 안이면 다른 사주도 함께 보여 줍니다.'}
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

/** 계산이 성공했을 때의 본문: 경계 안내, 원국표, 오행, 강약·용신, 원국 풀이, 주제별 풀이, 운, 신살, 모드별 아래쪽 */
function ResultBody({
  input,
  result,
  mode,
  elapsedMs,
}: {
  input: BirthInput;
  result: CalculationResult;
  mode: ViewMode;
  elapsedMs: number;
}) {
  // 순수 계산이라 렌더 중에 해도 된다 (입력·설정이 바뀔 때만 새 결과가 온다).
  // 표 변형(지장간·12운성·파·양인)은 계산에 쓴 학파 프로파일을 따른다 (T2.6)
  const analysis = analyzeChart(
    result.pillars,
    getSchoolProfile(result.options.profileId).tableVariants,
  );
  return (
    <>
      <BoundaryNotice result={result} mode={mode} />
      <ChartSection result={result} analysis={analysis} mode={mode} />
      <ElementBars pillars={result.pillars} profileId={result.options.profileId} mode={mode} />
      <YongsinSection result={result} analysis={analysis} mode={mode} />
      <ChartReading pillars={result.pillars} analysis={analysis} mode={mode} />
      <InterpretationSection input={input} result={result} mode={mode} />
      <LuckSection input={input} result={result} analysis={analysis} mode={mode} />
      <SinsalReference analysis={analysis} mode={mode} />
      <ModeDetail mode={mode} result={result} elapsedMs={elapsedMs} />
    </>
  );
}

/** 사주 결과 화면: 적용 설정, 원국표, 경계 출생 안내, 오행 분포, 원국 풀이, 운의 흐름, 전문가 모드의 계산 설정·계산 과정 */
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
        {outcome.ok && <AppliedSettingsLine options={outcome.result.options} mode={mode} />}
      </header>
      {mode === 'expert' && <CalcSettingsPanel />}
      {outcome.ok ? (
        <ResultBody input={entry.input} result={outcome.result} mode={mode} elapsedMs={elapsedMs} />
      ) : (
        <p className="text-sm text-destructive">{birthDateErrorMessage(outcome.error)}</p>
      )}
      <BackToForm label="입력 고치기" />
    </div>
  );
}
