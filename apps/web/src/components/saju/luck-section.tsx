'use client';

import { wolunOf, type BirthInput, type DaeunPillar } from '@yeoksul/engine';
import type { LuckPairSpan } from '@yeoksul/knowledge';

import { ScreenSection } from '@/components/layout/screen-section';
import {
  alternativeLines,
  daeunAgeLabel,
  daeunMethodLines,
  daeunSummary,
  ganjiText,
  luckRelationLines,
  roleLine,
  versusLines,
} from '@/features/saju/luck-labels';
import {
  daeunReadingOf,
  luckLines,
  seunViewOf,
  shownSeunYears,
  type DaeunView,
  type LuckContext,
  type LuckReading,
} from '@/features/saju/luck-view';
import type { MomentReading } from '@/features/saju/moment-luck';
import { SECTION_GUIDES } from '@/features/saju/section-guides';
import { formatLocal, localClockOf } from '@/features/saju/time-format';
import type { LuckTimeline, SeunYearRange } from '@/features/saju/use-luck-timeline';
import { citationsLabel } from '@/features/saju/yongsin-view';
import { textModeOf } from '@/lib/feature-flags';
import { cn } from '@/lib/utils';
import { webfontText } from '@/lib/hanja-forms';

import { EvidenceOnly } from './evidence-only';
import { momentHeadingId } from './moment-topic';
import { SectionGuide } from './section-guide';
import { SeunLink, SeunYearSelect } from './seun-year-select';

/** 이번 달과 오늘 칸의 이름 */
const MOMENT_NAMES: Readonly<Record<MomentReading['span'], string>> = {
  day: '오늘',
  month: '이번 달',
};

/** 소제목 */
function SubTitle({ id, children }: { id: string; children: string }) {
  return (
    <h3 id={id} className="text-lg font-semibold">
      {children}
    </h3>
  );
}

/** 글줄 목록 (전문가 모드 관계·계산 방식) */
function LineList({ lines, label }: { lines: readonly string[]; label: string }) {
  if (lines.length === 0) return null;
  return (
    <ul aria-label={label} className="list-disc space-y-0.5 pl-4 text-xs leading-relaxed">
      {lines.map((line) => (
        <li key={line}>{webfontText(line)}</li>
      ))}
    </ul>
  );
}

/** 운 하나의 풀이: 결론 하나와 원국과의 만남 (T18.3). 쉬운 모드의 운도 같이 쓴다 (T20.1) */
export function EasyLuckLines({ lines }: { lines: readonly string[] }) {
  return (
    <ul className="space-y-0.5" data-luck-lines>
      {lines.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  );
}

/** 운 하나의 풀이 문장. 근거를 보일 때만 전문가 모드가 카드의 원문 요약과 출처를 쓴다 (T17.1) */
function CardLines({ reading, span }: { reading: LuckReading; span: LuckPairSpan }) {
  const mode = textModeOf('expert');
  if (mode !== 'expert') return <EasyLuckLines lines={luckLines(reading, span, mode)} />;
  return (
    <ul aria-label="운 해석 카드" className="space-y-1.5 text-xs leading-relaxed">
      {reading.cards.map((card) => (
        <li key={card.id} data-luck-card={card.id}>
          <span className="font-semibold">{card.title}</span> {webfontText(card.then.statement)}
          {card.then.remedy !== undefined && (
            <span className="block" data-luck-remedy>
              보완: {webfontText(card.then.remedy)}
            </span>
          )}
          <EvidenceOnly>
            <span className="block text-muted-foreground">
              근거: {webfontText(citationsLabel(card.sources))}
            </span>
          </EvidenceOnly>
        </li>
      ))}
    </ul>
  );
}

/** 운 하나의 읽기: 들어오는 기운의 역할 줄, 관계 줄, 카드 문장 */
function ReadingBlock(props: {
  reading: LuckReading;
  span: LuckPairSpan;
  versus?: readonly string[];
}) {
  const { reading, span, versus = [] } = props;
  return (
    <div className="space-y-1">
      <p className="text-sm text-muted-foreground">{roleLine(reading.interaction)}</p>
      <LineList lines={luckRelationLines(reading.interaction)} label="운과 원국의 관계" />
      <LineList lines={versus} label="세운과 대운의 관계" />
      <CardLines reading={reading} span={span} />
    </div>
  );
}

/** 대운표 칸 하나 */
function DaeunCell({ pillar, current }: { pillar: DaeunPillar; current: boolean }) {
  return (
    <li
      aria-current={current ? 'true' : undefined}
      data-daeun-order={pillar.order}
      className={cn(
        'px-0.5 py-2 text-center md:py-3',
        current ? 'bg-primary text-primary-foreground' : 'bg-card',
      )}
    >
      <span className="block text-[11px] md:text-xs">만 {pillar.startAge}</span>
      <span className="block font-display text-xl leading-snug font-bold md:text-2xl">
        {ganjiText(pillar.ganji)}
      </span>
      <span className="block text-[10px] md:text-xs">{localClockOf(pillar.handover).year}</span>
    </li>
  );
}

/** 대운표: 넓은 화면은 열 칸을 한 줄로, 휴대폰은 다섯 칸씩 두 줄로 (360px에서 가로 넘침 없음). 지금 칸만 색을 채운다 */
function DaeunGrid({ view }: { view: DaeunView }) {
  return (
    <ol
      aria-label="대운표"
      className="grid grid-cols-5 gap-px border border-primary bg-primary/30 md:grid-cols-10"
    >
      {view.calculation.primary.pillars.map((pillar) => (
        <DaeunCell
          key={pillar.order}
          pillar={pillar}
          current={view.current?.order === pillar.order}
        />
      ))}
    </ol>
  );
}

/** 시각 모름·경계 출생이면 다른 대운이 있을 수 있다는 안내 */
function DaeunAlternatives({ view }: { view: DaeunView }) {
  const lines = alternativeLines(view.calculation);
  if (lines.length === 0) return null;
  const reason =
    view.calculation.basis === 'day-range' ? '출생 시각을 몰라' : '출생이 절입 경계에 가까워';
  return (
    <div className="border border-dashed p-3 text-xs" data-daeun-alternatives>
      <p>{reason} 대운이 아래처럼 달라질 수 있습니다.</p>
      <LineList lines={lines} label="다른 대운" />
    </div>
  );
}

/** 대운: 안내, 요약, 대운표, 지금 대운 읽기, 계산 방식 */
function DaeunPart(props: { view: DaeunView; context: LuckContext; sex: BirthInput['sex'] }) {
  const { view, context, sex } = props;
  return (
    <div aria-labelledby="daeun-title" role="group" className="space-y-3">
      <SubTitle id="daeun-title">대운 (10년마다 바뀌는 운)</SubTitle>
      <SectionGuide>{SECTION_GUIDES.daeun}</SectionGuide>
      <p className="max-w-2xl" data-daeun-summary>
        {daeunSummary(view)}
      </p>
      <DaeunAlternatives view={view} />
      <DaeunGrid view={view} />
      {view.current !== null && <CurrentDaeun pillar={view.current} context={context} />}
      <LineList lines={daeunMethodLines(view.calculation.primary, sex)} label="대운 계산 방식" />
    </div>
  );
}

/** 지금 대운과 원국 */
function CurrentDaeun({ pillar, context }: { pillar: DaeunPillar; context: LuckContext }) {
  return (
    <div className="max-w-2xl space-y-1 pt-1">
      <p className="font-semibold">
        지금 대운 <span className="font-hanja">{ganjiText(pillar.ganji)}</span> (
        {daeunAgeLabel(pillar)})
      </p>
      <ReadingBlock reading={daeunReadingOf(context, pillar)} span="decade" />
    </div>
  );
}

/** 세운 한 해 */
function SeunCard(props: { view: DaeunView; context: LuckContext; year: number }) {
  const { view, context, year } = props;
  const seun = seunViewOf(context, view.calculation.primary, year);
  const versus =
    seun.daeun === null || seun.versus === null
      ? []
      : versusLines(seun.daeun, seun.seun.ganji, seun.versus);
  return (
    <article className="space-y-1 bg-card p-4 md:p-5" data-seun-year={year}>
      <p className="flex items-baseline justify-between gap-2 text-lg font-semibold">
        {year}년{' '}
        <span className="font-display text-3xl leading-none font-bold text-primary">
          {ganjiText(seun.seun.ganji)}
        </span>
      </p>
      <p className="text-xs text-muted-foreground">
        입춘 {formatLocal(localClockOf(seun.seun.start.instant))}부터
      </p>
      <ReadingBlock reading={seun} span="year" versus={versus} />
    </article>
  );
}

/** 고른 해의 월운 12개 (전문가 모드, FR-LUCK-05) */
function WolunList({ year }: { year: number }) {
  const lines = wolunOf(year).map(
    (month) =>
      `${month.branch}월 ${ganjiText(month.ganji)} · ${month.start.term.korean} ${formatLocal(localClockOf(month.start.instant))}부터`,
  );
  return (
    <details className="text-xs">
      <summary className="cursor-pointer text-muted-foreground">{year}년 월운 보기</summary>
      <LineList lines={lines} label={`${String(year)}년 월운`} />
    </details>
  );
}

/** 세운: 연도 고르기와 두 해 (기본은 올해·내년). 고른 해는 결과 화면이 함께 쓴다 (T6.2) */
function SeunPart(props: {
  view: DaeunView;
  context: LuckContext;
  range: SeunYearRange;
  selected: number;
  onSelect: (year: number) => void;
}) {
  const { view, context, range, selected, onSelect } = props;
  return (
    <div aria-labelledby="seun-title" role="group" className="space-y-3">
      <SubTitle id="seun-title">세운 (해마다의 운)</SubTitle>
      <SectionGuide>{SECTION_GUIDES.seun}</SectionGuide>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <SeunYearSelect range={range} selected={selected} onSelect={onSelect} />
        <SeunLink />
      </div>
      <div className="grid gap-px border border-primary/50 bg-primary/30 md:grid-cols-2">
        {shownSeunYears(selected, range).map((year) => (
          <SeunCard key={year} view={view} context={context} year={year} />
        ))}
      </div>
      <WolunList year={selected} />
    </div>
  );
}

/** 이번 달이나 오늘 한 칸: 간지와 한마디, 풀이로 가는 줄 */
function MomentCard({ reading }: { reading: MomentReading }) {
  return (
    <li className="space-y-1 bg-card p-4 md:p-5" data-moment-card={reading.span}>
      <p className="flex items-baseline justify-between gap-2 text-lg font-semibold">
        {MOMENT_NAMES[reading.span]}{' '}
        <span className="font-display text-3xl leading-none font-bold text-primary">
          {ganjiText(reading.ganji)}
        </span>
      </p>
      <p className="text-sm text-muted-foreground">{reading.period}</p>
      <p>{reading.headline}</p>
      <a
        href={`#${momentHeadingId(reading.span)}`}
        className="tap-area inline-block text-sm underline underline-offset-2"
      >
        {MOMENT_NAMES[reading.span]} 풀이 보기
      </a>
    </li>
  );
}

/** 월운과 일진: 지금 지나는 달과 오늘 (T17.2). 자세한 풀이는 주제별 풀이에 있다 */
function MomentPart({ moments }: { moments: readonly MomentReading[] }) {
  return (
    <div aria-labelledby="moment-title" role="group" className="space-y-3">
      <SubTitle id="moment-title">이번 달과 오늘 (월운과 일진)</SubTitle>
      <SectionGuide>{SECTION_GUIDES.moment}</SectionGuide>
      <ul className="grid gap-px border border-primary/50 bg-primary/30 md:grid-cols-2">
        {[...moments].reverse().map((reading) => (
          <MomentCard key={reading.span} reading={reading} />
        ))}
      </ul>
    </div>
  );
}

/** 칸의 안내. 용신을 정하지 못한 사주는 무엇을 볼지 덧붙인다 */
function LuckGuide({ held }: { held: boolean }) {
  return (
    <SectionGuide>
      {SECTION_GUIDES.luck}
      {held && <span data-luck-role-held> {SECTION_GUIDES.luckHeld}</span>}
    </SectionGuide>
  );
}

/**
 * 전문가 모드의 운의 흐름 (T4.8, T17.2): 대운표와 지금 대운, 세운 연도 고르기(기본 올해·내년), 이번 달과 오늘,
 * 계산 방식·관계 줄·월운 열두 달까지. 쉬운 모드는 easy-luck-section.tsx가 따로 그린다 (T20.1).
 * 대운·고른 해는 결과 화면의 운 시점(useLuckTimeline)을 받는다 (T6.2).
 */
export function LuckSection(props: {
  input: BirthInput;
  context: LuckContext;
  timeline: LuckTimeline;
  moments: readonly MomentReading[];
}) {
  const { input, context, timeline, moments } = props;
  const { view, range, year } = timeline;
  if (view === null || range === null || year === null) return null;
  return (
    <ScreenSection
      titleId="luck-title"
      title="운의 흐름"
      note={<LuckGuide held={context.eokbu.status !== 'decided'} />}
      wide
    >
      <div className="space-y-8">
        <DaeunPart view={view} context={context} sex={input.sex} />
        <SeunPart {...{ view, context, range }} selected={year} onSelect={timeline.selectYear} />
        <MomentPart moments={moments} />
      </div>
    </ScreenSection>
  );
}
