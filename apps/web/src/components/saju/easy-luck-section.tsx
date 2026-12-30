'use client';

import type { DaeunPillar } from '@yeoksul/engine';
import type { LuckTone } from '@yeoksul/knowledge';
import { CloudIcon, CloudSunIcon, SunIcon, type LucideIcon } from 'lucide-react';

import { ScreenSection } from '@/components/layout/screen-section';
import { daeunYearsLabel, easyAlternativeText, energyLine } from '@/features/saju/luck-labels';
import { luckSkyOf, type LuckSky } from '@/features/saju/luck-sky';
import {
  daeunReadingOf,
  luckLines,
  seunViewOf,
  shownSeunYears,
  type DaeunView,
  type LuckContext,
} from '@/features/saju/luck-view';
import { dateLabel } from '@/features/saju/moment-luck';
import { EASY_SECTION_GUIDES, SECTION_GUIDES } from '@/features/saju/section-guides';
import { localClockOf } from '@/features/saju/time-format';
import type { LuckTimeline } from '@/features/saju/use-luck-timeline';
import { cn } from '@/lib/utils';

import { EasyLuckLines } from './luck-section';
import { SectionGuide } from './section-guide';
import { SeunLink, SeunYearSelect } from './seun-year-select';

/** 하늘의 그림: 맞는 기운은 해, 잔잔하면 해와 구름, 천천히 갈 때는 구름 */
const SKY_ICONS: Readonly<Record<LuckTone, LucideIcon>> = {
  good: SunIcon,
  even: CloudSunIcon,
  caution: CloudIcon,
};

/** 앞쪽과 뒤쪽의 그림과 이름 */
function SkyMark({ sky, className }: { sky: LuckSky; className?: string }) {
  const [Front, Back] = [SKY_ICONS[sky.front], SKY_ICONS[sky.back]];
  return (
    <span className={cn('inline-flex items-center gap-1.5', className)} data-sky={sky.label}>
      <span className="inline-flex gap-0.5" aria-hidden="true">
        <Front className="size-4 md:size-5" />
        <Back className="size-4 md:size-5" />
      </span>
      <span className="leading-tight">{sky.label}</span>
    </span>
  );
}

/** 10년 하나: 시작하는 나이와 하늘. 지금 칸만 색을 채운다 */
function DecadeCell(props: { pillar: DaeunPillar; context: LuckContext; current: boolean }) {
  const { pillar, context, current } = props;
  const sky = luckSkyOf(daeunReadingOf(context, pillar).interaction);
  return (
    <li
      aria-current={current ? 'true' : undefined}
      data-daeun-order={pillar.order}
      className={cn(
        'flex flex-col items-center gap-1 px-0.5 py-2.5 text-center md:py-3',
        current ? 'bg-primary text-primary-foreground' : 'bg-card',
      )}
    >
      <span className="text-sm font-semibold md:text-base">{pillar.startAge}세~</span>
      {sky !== null && <SkyMark sky={sky} className="flex-col text-xs" />}
      {current && <span className="text-xs font-semibold">지금</span>}
    </li>
  );
}

/** 10년 운: 열 칸과 지금 지나는 10년의 풀이 */
function DecadePart({ view, context }: { view: DaeunView; context: LuckContext }) {
  const { calculation, current } = view;
  const alternative = easyAlternativeText(calculation);
  return (
    <div aria-labelledby="daeun-title" role="group" className="space-y-3">
      <h3 id="daeun-title" className="text-lg font-semibold">
        10년마다 바뀌는 운
      </h3>
      <SectionGuide>{EASY_SECTION_GUIDES.daeun}</SectionGuide>
      <ol
        aria-label="10년 운"
        className="grid grid-cols-5 gap-px border border-primary bg-primary/30 md:grid-cols-10"
      >
        {calculation.primary.pillars.map((pillar) => (
          <DecadeCell
            key={pillar.order}
            {...{ pillar, context }}
            current={current?.order === pillar.order}
          />
        ))}
      </ol>
      {current !== null && <CurrentDecade pillar={current} context={context} />}
      {alternative !== null && (
        <p className="text-sm text-muted-foreground" data-daeun-alternatives>
          {alternative}
        </p>
      )}
    </div>
  );
}

/** 지금 지나는 10년 */
function CurrentDecade({ pillar, context }: { pillar: DaeunPillar; context: LuckContext }) {
  const reading = daeunReadingOf(context, pillar);
  return (
    <div className="max-w-2xl space-y-1 pt-1" data-decade-now>
      <p className="font-semibold">지금 10년 ({daeunYearsLabel(pillar)})</p>
      <p className="text-sm text-muted-foreground">{energyLine(reading.interaction)}</p>
      <EasyLuckLines lines={luckLines(reading, 'decade', 'easy')} />
    </div>
  );
}

/** 한 해: 하늘과 언제부터인지, 풀이 */
function YearCard(props: { view: DaeunView; context: LuckContext; year: number }) {
  const { view, context, year } = props;
  const reading = seunViewOf(context, view.calculation.primary, year);
  const sky = luckSkyOf(reading.interaction);
  const start = localClockOf(reading.seun.start.instant);
  return (
    <article className="space-y-1 bg-card p-4 md:p-5" data-seun-year={year}>
      <p className="flex items-center justify-between gap-2 text-lg font-semibold">
        {year}년 {sky !== null && <SkyMark sky={sky} className="text-base text-primary" />}
      </p>
      <p className="text-sm text-muted-foreground">
        {dateLabel(start)}부터 · {energyLine(reading.interaction)}
      </p>
      <EasyLuckLines lines={luckLines(reading, 'year', 'easy')} />
    </article>
  );
}

/** 해마다의 운: 해 고르기와 두 해. 고른 해는 주제별 풀이에도 반영된다 (T6.2) */
function YearPart(props: {
  view: DaeunView;
  context: LuckContext;
  range: { first: number; last: number };
  selected: number;
  onSelect: (year: number) => void;
}) {
  const { view, context, range, selected, onSelect } = props;
  return (
    <div aria-labelledby="seun-title" role="group" className="space-y-3">
      <h3 id="seun-title" className="text-lg font-semibold">
        해마다의 운
      </h3>
      <SectionGuide>{EASY_SECTION_GUIDES.seun}</SectionGuide>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <SeunYearSelect range={range} selected={selected} onSelect={onSelect} />
        <SeunLink />
      </div>
      <div className="grid gap-px border border-primary/50 bg-primary/30 md:grid-cols-2">
        {shownSeunYears(selected, range).map((year) => (
          <YearCard key={year} {...{ view, context, year }} />
        ))}
      </div>
    </div>
  );
}

/**
 * 쉬운 모드의 운의 흐름 (T20.1): 간지와 절기 시각 대신 나이와 하늘(맑음·흐림)로 보인다.
 * 이번 달과 오늘은 주제별 풀이가 맨 앞에서 말하므로 여기서 되풀이하지 않는다
 */
export function EasyLuckSection(props: { context: LuckContext; timeline: LuckTimeline }) {
  const { context, timeline } = props;
  const { view, range, year } = timeline;
  if (view === null || range === null || year === null) return null;
  const held = context.eokbu.status !== 'decided';
  return (
    <ScreenSection
      titleId="luck-title"
      title="운의 흐름"
      note={
        <SectionGuide>
          {held ? (
            <span data-luck-role-held>{SECTION_GUIDES.luckHeld}</span>
          ) : (
            EASY_SECTION_GUIDES.luck
          )}
        </SectionGuide>
      }
      wide
    >
      <div className="space-y-8">
        <DecadePart view={view} context={context} />
        <YearPart {...{ view, context, range }} selected={year} onSelect={timeline.selectYear} />
      </div>
    </ScreenSection>
  );
}
