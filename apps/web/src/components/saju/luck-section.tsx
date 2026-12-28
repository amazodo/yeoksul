'use client';

import {
  wolunOf,
  type BirthInput,
  type CalculationResult,
  type ChartAnalysis,
  type DaeunPillar,
} from '@yeoksul/engine';
import type { RuleCard } from '@yeoksul/knowledge';

import { ScreenSection } from '@/components/layout/screen-section';
import {
  alternativeLines,
  daeunAgeLabel,
  daeunMethodLines,
  daeunSummary,
  ganjiText,
  LUCK_ROLE_HELD_NOTE,
  luckRelationLines,
  roleLine,
  versusLines,
} from '@/features/saju/luck-labels';
import {
  daeunReadingOf,
  easyLines,
  luckContextOf,
  seunViewOf,
  shownSeunYears,
  type DaeunView,
  type LuckContext,
  type LuckReading,
} from '@/features/saju/luck-view';
import { formatLocal, localClockOf } from '@/features/saju/time-format';
import type { LuckTimeline, SeunYearRange } from '@/features/saju/use-luck-timeline';
import { citationsLabel } from '@/features/saju/yongsin-view';
import { cn } from '@/lib/utils';
import { webfontText } from '@/lib/hanja-forms';
import type { ViewMode } from '@/stores/view-mode-store';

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

/** 카드 문장: 쉬운 모드는 쉬운 문장·보완 문장, 전문가 모드는 원문 요약·보완 문장·근거 */
function CardLines({ cards, mode }: { cards: readonly RuleCard[]; mode: ViewMode }) {
  if (mode === 'easy') {
    return (
      <ul className="space-y-0.5">
        {easyLines(cards).map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    );
  }
  return (
    <ul aria-label="운 해석 카드" className="space-y-1.5 text-xs leading-relaxed">
      {cards.map((card) => (
        <li key={card.id} data-luck-card={card.id}>
          <span className="font-semibold">{card.title}</span> {webfontText(card.then.statement)}
          {card.then.remedy !== undefined && (
            <span className="block" data-luck-remedy>
              보완: {webfontText(card.then.remedy)}
            </span>
          )}
          <span className="block text-muted-foreground">
            근거: {webfontText(citationsLabel(card.sources))}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** 운 하나의 읽기: 역할 줄, 전문가는 관계 줄(세운은 대운과의 관계까지), 카드 */
function ReadingBlock(props: { reading: LuckReading; mode: ViewMode; versus?: readonly string[] }) {
  const { reading, mode, versus = [] } = props;
  return (
    <div className="space-y-1">
      <p className="text-xs text-muted-foreground">{roleLine(reading.interaction)}</p>
      {mode === 'expert' && (
        <>
          <LineList lines={luckRelationLines(reading.interaction)} label="운과 원국의 관계" />
          <LineList lines={versus} label="세운과 대운의 관계" />
        </>
      )}
      <CardLines cards={reading.cards} mode={mode} />
    </div>
  );
}

/** 대운표 칸 하나 */
function DaeunCell({
  pillar,
  current,
  mode,
}: {
  pillar: DaeunPillar;
  current: boolean;
  mode: ViewMode;
}) {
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
      {mode === 'expert' && (
        <span className="block text-[10px] md:text-xs">{localClockOf(pillar.handover).year}</span>
      )}
    </li>
  );
}

/** 대운표: 넓은 화면은 열 칸을 한 줄로, 휴대폰은 다섯 칸씩 두 줄로 (360px에서 가로 넘침 없음). 지금 칸만 색을 채운다 */
function DaeunGrid({ view, mode }: { view: DaeunView; mode: ViewMode }) {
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
          mode={mode}
        />
      ))}
    </ol>
  );
}

/** 시각 모름·경계 출생이면 다른 대운이 있을 수 있다는 안내 */
function DaeunAlternatives({ view, mode }: { view: DaeunView; mode: ViewMode }) {
  const lines = alternativeLines(view.calculation);
  if (lines.length === 0) return null;
  const reason =
    view.calculation.basis === 'day-range' ? '출생 시각을 몰라' : '출생이 절입 경계에 가까워';
  return (
    <div className="border border-dashed p-3 text-xs" data-daeun-alternatives>
      <p>{reason} 대운이 아래처럼 달라질 수 있습니다.</p>
      {mode === 'expert' ? (
        <LineList lines={lines} label="다른 대운" />
      ) : (
        <p>{lines.length}가지 다른 대운이 있습니다. 전문가 모드에서 볼 수 있습니다.</p>
      )}
    </div>
  );
}

/** 대운: 요약, 대운표, 지금 대운 읽기, 전문가 계산 방식 */
function DaeunPart(props: {
  view: DaeunView;
  context: LuckContext;
  mode: ViewMode;
  sex: BirthInput['sex'];
}) {
  const { view, context, mode, sex } = props;
  return (
    <div aria-labelledby="daeun-title" role="group" className="space-y-3">
      <SubTitle id="daeun-title">대운 (10년마다 바뀌는 운)</SubTitle>
      <p className="max-w-2xl" data-daeun-summary>
        {daeunSummary(view)}
      </p>
      <DaeunAlternatives view={view} mode={mode} />
      <DaeunGrid view={view} mode={mode} />
      {view.current !== null && (
        <CurrentDaeun pillar={view.current} context={context} mode={mode} />
      )}
      {mode === 'expert' && (
        <LineList lines={daeunMethodLines(view.calculation.primary, sex)} label="대운 계산 방식" />
      )}
    </div>
  );
}

/** 지금 대운과 원국 */
function CurrentDaeun(props: { pillar: DaeunPillar; context: LuckContext; mode: ViewMode }) {
  const { pillar, context, mode } = props;
  return (
    <div className="max-w-2xl space-y-1 pt-1">
      <p className="font-semibold">
        지금 대운 <span className="font-hanja">{ganjiText(pillar.ganji)}</span> (
        {daeunAgeLabel(pillar)})
      </p>
      <ReadingBlock reading={daeunReadingOf(context, pillar)} mode={mode} />
    </div>
  );
}

/** 세운 한 해 */
function SeunCard(props: { view: DaeunView; context: LuckContext; year: number; mode: ViewMode }) {
  const { view, context, year, mode } = props;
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
      <ReadingBlock reading={seun} mode={mode} versus={versus} />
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

/** 세운 연도 고르기 (native select: 모바일에서 휠 목록) */
function SeunYearSelect(props: {
  range: SeunYearRange;
  selected: number;
  onSelect: (year: number) => void;
}) {
  const { range, selected, onSelect } = props;
  const years = Array.from({ length: range.last - range.first + 1 }, (_, i) => range.first + i);
  return (
    <label className="flex items-center gap-2 text-sm">
      <span>보고 싶은 해</span>
      <select
        value={selected}
        onChange={(event) => {
          onSelect(Number(event.target.value));
        }}
        className="rounded-md border border-input bg-card px-2.5 py-1.5 text-base"
      >
        {years.map((year) => (
          <option key={year} value={year}>
            {year}년
          </option>
        ))}
      </select>
    </label>
  );
}

/** 고른 해가 주제별 풀이의 운 문단에도 반영된다는 안내 (T6.2) */
function SeunLinkHint() {
  return (
    <p className="text-xs text-muted-foreground">
      고른 해는 &apos;주제별 풀이&apos;의 운 문단에도 반영돼요.{' '}
      <a href="#interpretation-year" className="underline underline-offset-2">
        그해 풀이 보기
      </a>
    </p>
  );
}

/** 세운: 연도 고르기와 두 해 (기본은 올해·내년). 고른 해는 결과 화면이 함께 쓴다 (T6.2) */
function SeunPart(props: {
  view: DaeunView;
  context: LuckContext;
  mode: ViewMode;
  range: SeunYearRange;
  selected: number;
  onSelect: (year: number) => void;
}) {
  const { view, context, mode, range, selected, onSelect } = props;
  return (
    <div aria-labelledby="seun-title" role="group" className="space-y-3">
      <SubTitle id="seun-title">세운 (해마다의 운)</SubTitle>
      <SeunYearSelect range={range} selected={selected} onSelect={onSelect} />
      <SeunLinkHint />
      <div className="grid gap-px border border-primary/50 bg-primary/30 md:grid-cols-2">
        {shownSeunYears(selected, range).map((year) => (
          <SeunCard key={year} view={view} context={context} year={year} mode={mode} />
        ))}
      </div>
      {mode === 'expert' && <WolunList year={selected} />}
    </div>
  );
}

/**
 * 운의 흐름 (T4.8): 대운표와 지금 대운, 세운 연도 고르기(기본 올해·내년).
 * 쉬운 모드는 요약과 쉬운 문장, 전문가 모드는 계산 방식·관계 줄·카드 근거·월운.
 * 대운·고른 해는 결과 화면의 운 시점(useLuckTimeline)을 받는다 (T6.2).
 */
export function LuckSection(props: {
  input: BirthInput;
  result: CalculationResult;
  analysis: ChartAnalysis;
  mode: ViewMode;
  timeline: LuckTimeline;
}) {
  const { input, result, analysis, mode, timeline } = props;
  const { view, range, year } = timeline;
  if (view === null || range === null || year === null) return null;
  const context = luckContextOf(result, analysis);
  return (
    <ScreenSection titleId="luck-title" title="운의 흐름" wide>
      <div className="space-y-8">
        {context.eokbu.status !== 'decided' && (
          <p className="border border-dashed p-3 text-sm" data-luck-role-held>
            {LUCK_ROLE_HELD_NOTE}
          </p>
        )}
        <DaeunPart view={view} context={context} mode={mode} sex={input.sex} />
        <SeunPart
          {...{ view, context, mode, range }}
          selected={year}
          onSelect={timeline.selectYear}
        />
      </div>
    </ScreenSection>
  );
}
