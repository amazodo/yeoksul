'use client';

import {
  analyzeChart,
  type BirthInput,
  type CalculationResult,
  type ChartAnalysis,
} from '@yeoksul/engine';
import { getSchoolProfile } from '@yeoksul/knowledge';
import { Fragment, type ReactNode } from 'react';

import { ServiceGrid } from '@/components/home/service-menu';
import { BookSpread } from '@/components/layout/book-spread';
import {
  BandStage,
  SCREEN_TITLE_CLASS,
  ScreenBand,
  ScreenBody,
} from '@/components/layout/screen-band';
import { PAGE_TITLE_CLASS, SECTION_TITLE_CLASS } from '@/components/layout/screen-section';
import { birthDateErrorMessage } from '@/features/birth-form/date-messages';
import { isSouthernBirth } from '@/features/birth-form/world-zones';
import { RESULT_TITLE } from '@/features/navigation/paths';
import { describeInput } from '@/features/saju/input-summary';
import {
  isFirstLinked,
  isSpreadSection,
  resultSectionLinksOf,
  resultSectionsOf,
  type ResultSectionId,
} from '@/features/saju/result-sections';
import { useLuckTimeline, type LuckTimeline } from '@/features/saju/use-luck-timeline';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { useViewModeStore, type ViewMode } from '@/stores/view-mode-store';

import { AppliedSettingsLine } from './applied-settings-line';
import { BoundaryNotice } from './boundary-notice';
import { CalcSettingsPanel } from './calc-settings-panel';
import { ChatSection } from './chat-section';
import { ChartReading } from './chart-reading';
import { ElementBars } from './element-bars';
import { InterpretationSection } from './interpretation-section';
import { LuckSection } from './luck-section';
import { BackToForm, NoInput } from './no-input';
import { PillarChart } from './pillar-chart';
import { ResultNav } from './result-nav';
import { ShareSection } from './share-section';
import { SinsalReference } from './sinsal-reference';
import { TracePanel } from './trace-panel';
import { YongsinSection } from './yongsin-section';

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
    <section aria-labelledby="chart-title" className="space-y-3">
      <h2 id="chart-title" className={PAGE_TITLE_CLASS}>
        원국표
      </h2>
      <PillarChart pillars={result.pillars} analysis={analysis} mode={mode} />
      <p className="text-xs leading-relaxed text-muted-foreground">
        붉은 테두리는 일간(나를 나타내는 글자)입니다.
        {mode === 'expert' && ' 지지의 십신은 정기 기준, 12운성은 일간 기준입니다.'}
        {!result.hourKnown &&
          ' 시각을 몰라 시주는 판단하지 않고, 나머지 세 기둥은 그날 정오 기준입니다.'}
        {result.timeApproximate &&
          ' 시각을 대략(±10분)으로 넣어, 시진·자시·절입 경계에서 10분 안이면 다른 사주도 함께 보여 줍니다.'}
      </p>
    </section>
  );
}

/** 쉬운 모드 맨 아래 안내 한 줄 (전문가 모드는 그 자리에 계산 과정 칸) */
function EasyModeHint() {
  return (
    <p className="text-sm text-muted-foreground">
      전문가 모드로 바꾸면 계산 과정(표준시·진태양시·절입 시각)과 근거 자료 ID를 볼 수 있습니다.
    </p>
  );
}

/** 다른 화면으로 가는 여섯 칸 (T16.2) */
function LinkedMenu() {
  return (
    <section aria-labelledby="linked-title" className="space-y-4 break-keep md:space-y-6">
      <h2 id="linked-title" className={SECTION_TITLE_CLASS}>
        이어서 보기
      </h2>
      <ServiceGrid linkedFirst />
    </section>
  );
}

/** 결과 칸 하나를 그리는 데 쓰는 값 */
interface SectionContext {
  readonly input: BirthInput;
  readonly result: CalculationResult;
  readonly analysis: ChartAnalysis;
  readonly mode: ViewMode;
  readonly elapsedMs: number;
  readonly timeline: LuckTimeline;
}

/** 주제별 풀이가 쓰는 운 시점 */
function yearsOf({ now, currentYear, year }: LuckTimeline) {
  return { now, currentYear, year };
}

/** 강약·용신 칸 (남반구 출생이면 계절 안내가 붙는다) */
function yongsinNode({ input, result, analysis, mode }: SectionContext): ReactNode {
  const southern = isSouthernBirth(input.place);
  return <YongsinSection {...{ result, analysis, mode, southern }} />;
}

/** 맨 위의 펼친 책: 원국표와 오행 분포 (T16.2) */
function ChartSpread({ result, analysis, mode }: SectionContext) {
  const { pillars, options } = result;
  return (
    <BandStage>
      <BookSpread
        left={<ChartSection result={result} analysis={analysis} mode={mode} />}
        right={<ElementBars pillars={pillars} profileId={options.profileId} mode={mode} />}
      />
    </BandStage>
  );
}

/** 결과 칸 하나 */
function sectionNode(id: ResultSectionId, context: SectionContext): ReactNode {
  const { input, result, analysis, mode, elapsedMs, timeline } = context;
  const { pillars } = result;
  if (isFirstLinked(id)) return <LinkedMenu />;
  switch (id) {
    case 'interpretation':
      return <InterpretationSection {...{ input, result, mode, ...yearsOf(timeline) }} />;
    case 'yongsin':
      return yongsinNode(context);
    case 'luck':
      return <LuckSection {...{ input, result, analysis, mode, timeline }} />;
    case 'reading':
      return <ChartReading pillars={pillars} analysis={analysis} mode={mode} />;
    case 'sinsal':
      return <SinsalReference analysis={analysis} mode={mode} />;
    case 'share':
      return <ShareSection input={input} result={result} analysis={analysis} />;
    case 'chat':
      return <ChatSection {...{ input, result, mode, timeline }} />;
    case 'trace':
      return <TracePanel result={result} elapsedMs={elapsedMs} />;
    default:
      return null;
  }
}

/**
 * 원국의 분석. 순수 계산이라 렌더 중에 해도 된다 (입력·설정이 바뀔 때만 새 결과가 온다).
 * 표 변형(지장간·12운성·파·양인)은 계산에 쓴 학파 프로파일을 따른다 (T2.6)
 */
function analysisOf(result: CalculationResult) {
  return analyzeChart(result.pillars, getSchoolProfile(result.options.profileId).tableVariants);
}

/**
 * 계산이 성공했을 때의 본문: 칸 바로가기, 전문가 모드의 계산 설정, 경계 안내, 모드별 차례의 칸들 (T6.2).
 * 쉬운 모드는 원국표·오행 다음에 주제별 풀이, 전문가 모드는 근거 차례 (result-sections.ts)
 */
function ResultBody(props: {
  input: BirthInput;
  result: CalculationResult;
  mode: ViewMode;
  elapsedMs: number;
  settings: ReactNode;
  chatEnabled: boolean;
}) {
  const { input, result, mode, chatEnabled } = props;
  const timeline = useLuckTimeline(input);
  const analysis = analysisOf(result);
  const sections = resultSectionsOf(mode, { luck: timeline.view !== null, chat: chatEnabled });
  const bodySections = sections.filter((id) => !isSpreadSection(id));
  const context = { ...props, analysis, timeline };
  return (
    <>
      <ResultNav links={resultSectionLinksOf(sections)} />
      <ChartSpread {...context} />
      <ScreenBody>
        {props.settings}
        <BoundaryNotice result={result} mode={mode} />
        {bodySections.map((id) => (
          <Fragment key={id}>{sectionNode(id, context)}</Fragment>
        ))}
        {mode === 'easy' && <EasyModeHint />}
        <BackToForm label="입력 고치기" />
      </ScreenBody>
    </>
  );
}

/**
 * 사주 결과 화면: 화면 머리(입력·적용 설정), 바로가기 줄, 원국표와 오행의 두 쪽, 그 아래 전문가 모드의
 * 계산 설정과 나머지 칸, 입력 고치기. 계산이 실패해도 전문가 모드는 계산 설정을 보인다.
 * chatEnabled는 서버가 AI 상담을 켰는지다 (T8.8, 페이지가 서버 환경 변수로 정한다)
 */
export function SajuResult({ chatEnabled = false }: { chatEnabled?: boolean }) {
  const entry = useBirthInputStore((state) => state.entry);
  const mode = useViewModeStore((state) => state.mode);
  const calculation = useBirthInputStore((state) => state.calculation);
  if (entry === null || calculation === null) return <NoInput />;
  const { outcome, elapsedMs } = calculation;
  const settings = mode === 'expert' ? <CalcSettingsPanel /> : null;
  return (
    <div data-calc-ms={elapsedMs.toFixed(1)}>
      <ScreenBand title={<h1 className={SCREEN_TITLE_CLASS}>{RESULT_TITLE}</h1>}>
        <p className="text-base text-band-foreground">{describeInput(entry.input)}</p>
        {outcome.ok && <AppliedSettingsLine options={outcome.result.options} mode={mode} />}
      </ScreenBand>
      {outcome.ok ? (
        <ResultBody
          {...{ mode, elapsedMs, settings, chatEnabled }}
          input={entry.input}
          result={outcome.result}
        />
      ) : (
        <ScreenBody>
          {settings}
          <p className="text-destructive">{birthDateErrorMessage(outcome.error)}</p>
          <BackToForm label="입력 고치기" />
        </ScreenBody>
      )}
    </div>
  );
}
