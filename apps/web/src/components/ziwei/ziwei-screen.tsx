'use client';

import {
  solarToLunar,
  type CalculationResult,
  type CalendarDate,
  type Sex,
  type ZiweiChart,
} from '@yeoksul/engine';

import { ReferenceSection } from '@/components/fortune/reference-section';
import { BackToResult } from '@/components/layout/back-to-result';
import { ScreenBand, ScreenBody } from '@/components/layout/screen-band';
import { ScreenHeading } from '@/components/layout/screen-heading';
import { AppliedSettingsLine } from '@/components/saju/applied-settings-line';
import { NoInput } from '@/components/saju/no-input';
import { useKoreaToday } from '@/features/daypick/use-korea-today';
import { ZIWEI_TITLE } from '@/features/navigation/paths';
import { ziweiFlowOf, type ZiweiFlow } from '@/features/ziwei/ziwei-limits-view';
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
import { FlowSection } from './ziwei-flow';
import {
  AreaSection,
  LifeSection,
  OtherPalaces,
  TransformSection,
  ZiweiSummary,
} from './ziwei-reading';

/** 명반의 점수와 풀이, 참고 */
function ZiweiReading(props: { chart: ZiweiChart; flow: ZiweiFlow | null; mode: ViewMode }) {
  const { chart, flow, mode } = props;
  const report = ziweiReportOf(chart, mode);
  return (
    <>
      <ZiweiSummary report={report} mode={mode} />
      <LifeSection chart={chart} mode={mode} />
      <AreaSection report={report} />
      {flow !== null && <FlowSection flow={flow} />}
      {mode === 'expert' && <TransformSection chart={chart} mode="easy" />}
      <OtherPalaces chart={chart} mode={mode} />
      <ReferenceSection content={ziweiReferenceOf(chart, report)} showIds={mode === 'expert'} />
    </>
  );
}

/** 때의 흐름. 오늘을 아직 모르거나 음력 표 밖의 해면 null */
function flowOf(
  person: { readonly chart: ZiweiChart; readonly sex: Sex },
  today: CalendarDate | null,
  mode: ViewMode,
): ZiweiFlow | null {
  const lunar = today === null ? null : solarToLunar(today);
  return lunar?.ok === true ? ziweiFlowOf(person, lunar.value.year, mode) : null;
}

/** 명반과 풀이. 시각을 모르면 까닭만 알린다 (FR-ZW-01) */
function ZiweiBody({ result, sex }: { result: CalculationResult; sex: Sex }) {
  const mode = useViewModeStore((state) => state.mode);
  const today = useKoreaToday();
  const chart = ziweiChartFrom(result);
  if (chart === null) {
    return (
      <ScreenBody>
        <p className="max-w-2xl leading-relaxed" data-ziwei-no-hour>
          {ZIWEI_NO_HOUR}
        </p>
        <BackToResult />
      </ScreenBody>
    );
  }
  const flow = flowOf({ chart, sex }, today, mode);
  return (
    <>
      <PalaceChart chart={chart} mode={mode} decades={flow?.decades ?? []} />
      <ScreenBody>
        {ziweiBirthNotes(result, chart, mode).map((note) => (
          <p key={note} className="border p-4 text-sm leading-relaxed" data-ziwei-note>
            {note}
          </p>
        ))}
        <ZiweiReading chart={chart} flow={flow} mode={mode} />
        <BackToResult />
      </ScreenBody>
    </>
  );
}

/**
 * 자미두수 화면 (T14.4~T14.6, FR-ZW-01~09). 내 사주는 결과 화면에서 계산해 둔 것을 쓴다.
 * 내 입력이 없으면(새로 고침·바로 열기) 첫 화면으로 안내한다
 */
export function ZiweiScreen() {
  const { entry, calculation } = useBirthInputStore();
  const mode = useViewModeStore((state) => state.mode);
  if (entry === null || calculation === null) return <NoInput />;
  const { outcome } = calculation;
  return (
    <>
      <ScreenBand title={<ScreenHeading>{ZIWEI_TITLE}</ScreenHeading>}>
        <p>{ZIWEI_CAUTION}</p>
        {outcome.ok && <AppliedSettingsLine options={outcome.result.options} mode={mode} />}
      </ScreenBand>
      {outcome.ok ? (
        <ZiweiBody result={outcome.result} sex={entry.input.sex} />
      ) : (
        <ScreenBody>
          <p className="text-destructive">내 사주를 계산하지 못해 별을 놓을 수 없어요.</p>
          <BackToResult />
        </ScreenBody>
      )}
    </>
  );
}
