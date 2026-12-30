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
import { DAY_PERIOD_LABELS, unknownTimeBasis } from '@/features/birth-form/day-periods';
import { isWideReach } from '@/features/birth-form/place-choices';
import { isSouthernBirth } from '@/features/birth-form/world-zones';
import { RESULT_TITLE } from '@/features/navigation/paths';
import type { RefinedTopics } from '@/features/refine/use-refined-topics';
import { glanceRowsOf } from '@/features/saju/glance';
import { describeInput } from '@/features/saju/input-summary';
import { hourBranchLabel } from '@/features/saju/labels';
import { luckContextOf, type LuckContext } from '@/features/saju/luck-view';
import { momentReadingsOf, type MomentReading } from '@/features/saju/moment-luck';
import {
  isFirstLinked,
  isSpreadSection,
  resultSectionLinksOf,
  resultSectionsOf,
  topicLinksOf,
  type ResultSectionId,
} from '@/features/saju/result-sections';
import { SECTION_GUIDES } from '@/features/saju/section-guides';
import type { SajuTextSource } from '@/features/saju-file/saju-text-parts';
import { useLuckTimeline, type LuckTimeline } from '@/features/saju/use-luck-timeline';
import { useShownTopics } from '@/features/saju/use-shown-topics';
import { useBirthInputStore } from '@/stores/birth-input-store';
import { useViewModeStore, type ViewMode } from '@/stores/view-mode-store';

import { AppliedSettingsLine } from './applied-settings-line';
import { BoundaryNotice } from './boundary-notice';
import { CalcSettingsPanel } from './calc-settings-panel';
import { ChatSection } from './chat-section';
import { ChartReading } from './chart-reading';
import { ElementBars } from './element-bars';
import { GlancePage } from './glance-page';
import { InterpretationSection } from './interpretation-section';
import { LuckSection } from './luck-section';
import { BackToForm, NoInput } from './no-input';
import { PillarChart } from './pillar-chart';
import { ResultNav } from './result-nav';
import { SaveAtTop, SaveSection } from './save-file';
import { SectionGuide } from './section-guide';
import { ShareSection } from './share-section';
import { SinsalReference } from './sinsal-reference';
import { TracePanel } from './trace-panel';
import { YongsinSection } from './yongsin-section';

/** 시각을 모를 때의 안내. 새벽·아침 같은 때를 알면 될 수 있는 시주도 (FR-IN-09, T18.9) */
function unknownTimeNote({ timePeriod, possibleHours }: CalculationResult): string {
  const base = `시각을 몰라 시주는 판단하지 않고, 나머지 세 기둥은 ${unknownTimeBasis(timePeriod)} 기준입니다.`;
  if (timePeriod === null) return base;
  const hours = possibleHours.map(hourBranchLabel).join('·');
  return `${base} ${DAY_PERIOD_LABELS[timePeriod]}에 태어났으니 시주는 ${hours} 가운데 하나입니다.`;
}

/** 출생지를 넓게 골랐어도 사주가 하나로 정해질 때의 안내. 달라질 수 있으면 경계 안내가 말한다 (T18.10) */
function widePlaceNotes({ hourKnown, placeReachMinutes, boundaries }: CalculationResult): string[] {
  const varies = boundaries.some(({ kind }) => kind === 'hour-branch' || kind === 'jasi');
  if (!hourKnown || varies || !isWideReach(placeReachMinutes)) return [];
  return ['출생지를 넓게 골랐지만, 그 안 어느 시·군에서 태어났어도 여덟 글자는 같습니다.'];
}

/** 원국표 아래의 안내: 전문가 모드의 기준, 시각을 모르거나 대략일 때 (FR-CAL-12) */
function chartNotes(result: CalculationResult, mode: ViewMode): string[] {
  return [
    ...(mode === 'expert' ? ['지지의 십신은 정기 기준, 12운성은 일간 기준입니다.'] : []),
    ...(result.hourKnown ? [] : [unknownTimeNote(result)]),
    ...(result.timeApproximate
      ? [
          '시각을 대략(±10분)으로 넣어, 시진·자시·절입 경계에서 10분 안이면 다른 사주도 함께 보여 줍니다.',
        ]
      : []),
    ...widePlaceNotes(result),
  ];
}

/** 원국표 영역: 무엇을 보는 표인지, 원국표, 시각 모름 안내 */
function ChartSection({
  result,
  analysis,
  mode,
}: {
  result: CalculationResult;
  analysis: ChartAnalysis;
  mode: ViewMode;
}) {
  const notes = chartNotes(result, mode);
  return (
    <section aria-labelledby="chart-title" className="space-y-3">
      <h2 id="chart-title" className={PAGE_TITLE_CLASS}>
        원국표
      </h2>
      <SectionGuide>{SECTION_GUIDES.chart}</SectionGuide>
      <PillarChart pillars={result.pillars} analysis={analysis} mode={mode} />
      {notes.length > 0 && (
        <p className="text-xs leading-relaxed text-muted-foreground">{notes.join(' ')}</p>
      )}
    </section>
  );
}

/** 쉬운 모드 맨 아래 안내 한 줄 (전문가 모드는 그 자리에 계산 과정 칸) */
function EasyModeHint() {
  return (
    <p className="text-sm text-muted-foreground">
      위쪽의 전문가 모드로 바꾸면 지장간과 12운성, 강약을 셈한 표, 계산 과정까지 볼 수 있어요.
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
  /** 운을 원국에 맞춰 볼 바탕 */
  readonly luck: LuckContext;
  /** 오늘과 이번 달의 풀이 */
  readonly moments: readonly MomentReading[];
  /** 주제별 풀이 */
  readonly shown: RefinedTopics;
}

/** 내려받는 글의 재료 */
function textSourceOf(context: SectionContext): SajuTextSource {
  const { input, result, analysis, timeline, luck, moments, shown } = context;
  const southern = isSouthernBirth(input.place);
  return { result, analysis, timeline, luck, moments, topics: shown.topics, southern };
}

/** 강약·용신 칸 (남반구 출생이면 계절 안내가 붙는다) */
function yongsinNode({ input, result, analysis, mode }: SectionContext): ReactNode {
  const southern = isSouthernBirth(input.place);
  return <YongsinSection {...{ result, analysis, mode, southern }} />;
}

/**
 * 맨 위의 펼친 책 (T16.2). 쉬운 모드는 한눈에 보기와 원국표를 마주 놓고 오행을 그 아래에 걸친다 (T18.5).
 * 전문가 모드는 원국표와 오행 분포
 */
function ChartSpread(context: SectionContext) {
  const { result, analysis, mode } = context;
  const { pillars, options } = result;
  const chart = <ChartSection result={result} analysis={analysis} mode={mode} />;
  const elements = <ElementBars pillars={pillars} profileId={options.profileId} mode={mode} />;
  return (
    <BandStage>
      {mode === 'easy' ? (
        <BookSpread
          left={<GlancePage rows={glanceRowsOf(context)} />}
          right={chart}
          footer={elements}
        />
      ) : (
        <BookSpread left={chart} right={elements} />
      )}
    </BandStage>
  );
}

/** 결과 칸 하나 */
function sectionNode(id: ResultSectionId, context: SectionContext): ReactNode {
  const { input, result, analysis, mode, elapsedMs, timeline, luck, moments, shown } = context;
  const { pillars } = result;
  if (isFirstLinked(id)) return <LinkedMenu />;
  switch (id) {
    case 'interpretation':
      return <InterpretationSection {...{ shown, moments, luck, mode, timeline }} />;
    case 'yongsin':
      return yongsinNode(context);
    case 'luck':
      return <LuckSection {...{ input, mode, timeline, moments }} context={luck} />;
    case 'reading':
      return <ChartReading pillars={pillars} analysis={analysis} mode={mode} />;
    case 'sinsal':
      return <SinsalReference analysis={analysis} mode={mode} />;
    case 'share':
      return <ShareSection {...{ input, result, analysis }} reading={context} />;
    case 'chat':
      return <ChatSection {...{ input, result, mode, timeline }} />;
    case 'trace':
      return <TracePanel result={result} elapsedMs={elapsedMs} />;
    case 'save':
      return <SaveSection source={textSourceOf(context)} />;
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

/** 화면 머리: 제목, 입력한 내용, 적용 설정, 내려받기 단추 */
function ResultBand(props: {
  input: BirthInput;
  /** 계산이 실패했으면 null */
  result: CalculationResult | null;
  mode: ViewMode;
  children?: ReactNode;
}) {
  const { input, result, mode, children } = props;
  return (
    <ScreenBand title={<h1 className={SCREEN_TITLE_CLASS}>{RESULT_TITLE}</h1>}>
      <p className="text-base text-band-foreground">{describeInput(input)}</p>
      {result !== null && <AppliedSettingsLine options={result.options} mode={mode} />}
      {children}
    </ScreenBand>
  );
}

/** 결과 화면이 받는 값 */
interface ResultBodyProps {
  readonly input: BirthInput;
  readonly result: CalculationResult;
  readonly mode: ViewMode;
  readonly elapsedMs: number;
  readonly settings: ReactNode;
  readonly chatEnabled: boolean;
}

/** 칸들이 함께 쓰는 값: 원국 분석, 운 시점, 오늘과 이번 달, 주제별 풀이 */
function useSectionContext(props: ResultBodyProps): SectionContext {
  const { input, result, mode, elapsedMs } = props;
  const timeline = useLuckTimeline(input);
  const shown = useShownTopics({ input, result, mode, timeline });
  const analysis = analysisOf(result);
  const luck = luckContextOf(result, analysis);
  const moments = momentReadingsOf(luck, timeline.now);
  return { input, result, mode, elapsedMs, analysis, timeline, shown, luck, moments };
}

/**
 * 계산이 성공했을 때의 본문: 화면 머리, 칸 바로가기, 전문가 모드의 계산 설정, 경계 안내, 모드별 차례의 칸들 (T6.2).
 * 쉬운 모드는 한눈에 보기와 원국표·오행 다음에 주제별 풀이, 전문가 모드는 강약·용신부터 (result-sections.ts)
 */
function ResultBody(props: ResultBodyProps) {
  const { input, result, mode, chatEnabled } = props;
  const context = useSectionContext(props);
  const available = { luck: context.timeline.view !== null, chat: chatEnabled };
  const sections = resultSectionsOf(mode, available);
  const topics = mode === 'easy' ? topicLinksOf(context.timeline) : undefined;
  return (
    <>
      <ResultBand input={input} result={result} mode={mode}>
        <SaveAtTop source={textSourceOf(context)} />
      </ResultBand>
      <ResultNav links={resultSectionLinksOf(sections, topics)} />
      <ChartSpread {...context} />
      <ScreenBody>
        {props.settings}
        <BoundaryNotice result={result} mode={mode} />
        {sections
          .filter((id) => !isSpreadSection(id))
          .map((id) => (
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
      {outcome.ok ? (
        <ResultBody
          {...{ mode, elapsedMs, settings, chatEnabled }}
          input={entry.input}
          result={outcome.result}
        />
      ) : (
        <>
          <ResultBand input={entry.input} result={null} mode={mode} />
          <ScreenBody>
            {settings}
            <p className="text-destructive">{birthDateErrorMessage(outcome.error)}</p>
            <BackToForm label="입력 고치기" />
          </ScreenBody>
        </>
      )}
    </div>
  );
}
