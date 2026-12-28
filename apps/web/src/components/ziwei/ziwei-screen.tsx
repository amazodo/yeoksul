'use client';

import type { CalculationResult, ZiweiChart } from '@yeoksul/engine';

import { ReferenceSection } from '@/components/fortune/reference-section';
import { BackToResult } from '@/components/layout/back-to-result';
import { ScreenHeading } from '@/components/layout/screen-heading';
import { AppliedSettingsLine } from '@/components/saju/applied-settings-line';
import { NoInput } from '@/components/saju/no-input';
import { ZIWEI_TITLE } from '@/features/navigation/paths';
import { ziweiReferenceOf, ziweiReportOf } from '@/features/ziwei/ziwei-report';
import {
  ZIWEI_CAUTION,
  ZIWEI_NO_HOUR,
  ziweiBirthNotes,
  ziweiChartFrom,
} from '@/features/ziwei/ziwei-view';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { useViewModeStore, type ViewMode } from '@/stores/view-mode-store';

import { PalaceChart } from './palace-chart';
import {
  AreaSection,
  LifeSection,
  OtherPalaces,
  TransformSection,
  ZiweiSummary,
} from './ziwei-reading';

/** 명반의 점수와 풀이, 참고 */
function ZiweiReading({ chart, mode }: { chart: ZiweiChart; mode: ViewMode }) {
  const report = ziweiReportOf(chart);
  return (
    <>
      <ZiweiSummary report={report} />
      <PalaceChart chart={chart} mode={mode} />
      <LifeSection chart={chart} mode="easy" />
      <AreaSection report={report} />
      <TransformSection chart={chart} mode="easy" />
      <OtherPalaces chart={chart} mode={mode} />
      <ReferenceSection content={ziweiReferenceOf(chart, report)} showIds={mode === 'expert'} />
    </>
  );
}

/** 명반과 풀이. 시각을 모르면 까닭만 알린다 (FR-ZW-01) */
function ZiweiBody({ result }: { result: CalculationResult }) {
  const mode = useViewModeStore((state) => state.mode);
  const chart = ziweiChartFrom(result);
  if (chart === null) {
    return (
      <p className="rounded-md border p-4 text-sm leading-relaxed" data-ziwei-no-hour>
        {ZIWEI_NO_HOUR}
      </p>
    );
  }
  return (
    <>
      <AppliedSettingsLine options={result.options} mode={mode} />
      {ziweiBirthNotes(result, chart).map((note) => (
        <p key={note} className="rounded-md border p-3 text-sm leading-relaxed" data-ziwei-note>
          {note}
        </p>
      ))}
      <ZiweiReading chart={chart} mode={mode} />
    </>
  );
}

/**
 * 자미두수 화면 (T14.4·T14.5, FR-ZW-01~08). 내 사주는 결과 화면에서 계산해 둔 것을 쓴다.
 * 내 입력이 없으면(새로 고침·바로 열기) 첫 화면으로 안내한다
 */
export function ZiweiScreen() {
  const { entry, calculation } = useBirthInputStore();
  if (entry === null || calculation === null) return <NoInput />;
  const { outcome } = calculation;
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <ScreenHeading>{ZIWEI_TITLE}</ScreenHeading>
        <p className="text-sm leading-relaxed">{ZIWEI_CAUTION}</p>
      </header>
      {outcome.ok ? (
        <ZiweiBody result={outcome.result} />
      ) : (
        <p className="text-sm text-destructive">내 사주를 계산하지 못해 별을 놓을 수 없어요.</p>
      )}
      <BackToResult />
    </div>
  );
}
