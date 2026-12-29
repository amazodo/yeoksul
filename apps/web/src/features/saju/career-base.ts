/**
 * 적성·직업의 기본 풀이 (T18.6): 일하는 사람으로서의 한마디, 일하는 방식, 맞는 일, 지치는 일, 옮길 때, 해 볼 일.
 * 맞는 일은 격국, 일하는 방식은 내 힘, 옮길 때는 해마다의 운으로 고른다.
 * 해의 느낌은 '올해 운'과 같은 셈(momentLuckOf)이라 서로 어긋나지 않는다.
 */
import { momentLuckOf, seunOf, type MomentLuck } from '@yeoksul/engine';
import type { CareerCue, TenGodGroup } from '@yeoksul/knowledge';
import { getTopicRows } from '@yeoksul/knowledge/topics';

import type { LuckContext } from './luck-view';
import type { LuckTexts, MomentArea } from './moment-luck';
import { powerOf } from './self-power';
import type { LuckTimeline } from './use-luck-timeline';

/** 옮길 때를 견줄 햇수 */
const MOVE_YEARS = 3;
/** 옮길 때를 말하는 나이 (연도의 차이로 센 나이) */
const WORKING_AGE = { from: 18, to: 74 } as const;
/** 표의 글에서 해를 넣을 자리 */
const YEAR_MARK = '{year}';

/** 역할을 정하기 어려운 사주에서 자리가 들어오기 쉬운 차례: 자리 → 재주 → 벌이 → 배움 → 나와 같은 기운 */
const OPEN_ORDER: readonly TenGodGroup[] = [
  'gwanseong',
  'siksang',
  'jaeseong',
  'inseong',
  'bigeop',
];

/** 견줄 한 해 */
interface YearLook extends Pick<MomentLuck, 'tone' | 'group'> {
  readonly year: number;
  /** 일터의 자리(월지)와 충하는 해인지 */
  readonly shaken: boolean;
}

/** 고른 해와 그 말 */
interface MovePick {
  readonly cue: CareerCue;
  readonly look: YearLook | null;
}

/** 옮길 때를 견줄 해들. 다음 해를 함께 보이는 때(12월부터 입춘)에는 다음 해부터 센다. 일할 나이가 아니면 비운다 */
export function moveYearsOf(
  timeline: Pick<LuckTimeline, 'range' | 'currentYear' | 'nextYear'>,
): readonly number[] {
  const { range, currentYear, nextYear } = timeline;
  const start = nextYear ?? currentYear;
  if (range === null || start === null) return [];
  const age = start - range.first;
  if (age < WORKING_AGE.from || age > WORKING_AGE.to) return [];
  return Array.from({ length: MOVE_YEARS }, (_, index) => start + index);
}

/** 한 해를 '올해 운'과 같은 방법으로 견준다 */
function lookOf(context: LuckContext, year: number): YearLook {
  const { tone, group, meetings } = momentLuckOf(context, seunOf(year).ganji);
  const shaken = meetings.some((item) => item.meeting === 'clash' && item.place === 'month');
  return { year, tone, group, shaken };
}

/** 자리가 들어오기 쉬운 해 */
function openLookOf(looks: readonly YearLook[]): YearLook | null {
  const rankOf = (look: YearLook) => OPEN_ORDER.indexOf(look.group);
  return looks.reduce<YearLook | null>(
    (best, look) => (best === null || rankOf(look) < rankOf(best) ? look : best),
    null,
  );
}

/** 옮길 해: 힘이 되는 해, 없으면 어느 쪽도 아닌 해. 세 해가 모두 부담이면 없다 */
function pickOf(context: LuckContext, looks: readonly YearLook[]): MovePick {
  if (context.eokbu.status !== 'decided') return { cue: 'open', look: openLookOf(looks) };
  for (const tone of ['good', 'even'] as const) {
    const look = looks.find((item) => item.tone === tone);
    if (look !== undefined)
      return { cue: `${tone}-${look === looks[0] ? 'first' : 'later'}`, look };
  }
  return { cue: 'hold', look: null };
}

/** 옮길 때의 말 하나에 해를 넣는다 */
function cueText(cue: CareerCue, year: number | null): string {
  const row = getTopicRows('topic-career-moves').find((item) => item.cue === cue);
  if (row === undefined) throw new Error(`옮길 때의 말이 없습니다: ${cue}`);
  return row.text.replace(YEAR_MARK, year === null ? '' : String(year));
}

/** 고른 해에 잘 맞는 자리. 힘이 되는 해이거나 자리가 들어오기 쉬운 해에만 말한다 */
function turnTexts({ cue, look }: MovePick): string[] {
  if (look === null || cue === 'even-first' || cue === 'even-later') return [];
  return getTopicRows('topic-career-turns')
    .filter((row) => row.group === look.group)
    .map((row) => row.text);
}

/** 일터의 자리가 흔들리는 해 */
function shakenTexts({ look }: MovePick, looks: readonly YearLook[]): string[] {
  const shaken = looks.find((item) => item.shaken);
  if (shaken === undefined) return [];
  return [cueText(shaken === look ? 'shaken-then' : 'shaken-apart', shaken.year)];
}

/** 옮길 때 */
function moveText(context: LuckContext, years: readonly number[]): string {
  const looks = years.map((year) => lookOf(context, year));
  const pick = pickOf(context, looks);
  return [
    cueText(pick.cue, pick.look?.year ?? null),
    ...turnTexts(pick),
    ...shakenTexts(pick, looks),
  ].join(' ');
}

/** 적성·직업의 기본 풀이. years가 비면 옮기는 이야기를 하지 않는다 */
export function careerBaseOf(context: LuckContext, years: readonly number[]): LuckTexts {
  const power = powerOf(context);
  const work = getTopicRows('topic-career').find(
    (row) => row.gyeokguk === context.facts['chart.gyeokguk'],
  );
  const way = getTopicRows('topic-career-ways').find((row) => row.power === power);
  if (work === undefined || way === undefined) throw new Error('적성·직업 표에 맞는 행이 없습니다');
  const moves: MomentArea[] = [
    { area: 'when', label: '옮길 때', text: moveText(context, years) },
    { area: 'before', label: '옮기기 전', text: way.before },
  ];
  return {
    headline: work.headline,
    paragraphs: [way.text],
    areas: [
      { area: 'fit', label: '맞는 일', text: work.fit },
      { area: 'tiring', label: '지치는 일', text: work.tiring },
      ...(years.length === 0 ? [] : moves),
    ],
    tip: work.tip,
  };
}
