/**
 * 날마다의 시각과 방향 (T13.6, FR-DP-11·12): 할 일을 언제 시작하면 좋은지, 이사 가는 쪽에 걸리는 것이 있는지.
 * 고른 방향은 이 화면에서만 쓰고 저장하지 않는다.
 */
import {
  guestDirections,
  joyDirections,
  pickHours,
  directionYearOf,
  yearDirections,
  type HourPick,
  type PickedDay,
} from '@yeoksul/engine';
import {
  BRANCHES,
  HOUSE_DIRECTIONS,
  type Branch,
  type DayActivity,
  type HouseDirection,
} from '@yeoksul/knowledge';

import { spokenClock } from '@/features/saju/time-format';

import { DAYPICK_TABLES } from './daypick-tables';

const HOURS_PER_BRANCH = 2;
const HOURS_PER_DAY = 24;
const NOON_HOUR = 12;
/** 子시는 밤 11시 30분에 든다. 서울의 해는 표준시보다 30분쯤 늦다 */
const FIRST_HOUR = 23;
const LATE_MINUTES = 30;

/** 여덟 방향의 이름 */
export const DIRECTION_NAMES: Readonly<Record<HouseDirection, string>> = {
  north: '북쪽',
  northeast: '북동쪽',
  east: '동쪽',
  southeast: '남동쪽',
  south: '남쪽',
  southwest: '남서쪽',
  west: '서쪽',
  northwest: '북서쪽',
};
/** 이사 가는 쪽: 아직 모르거나 여덟 방향 가운데 하나 */
export type MovingWay = HouseDirection | 'unknown';
/** 이사 가는 쪽의 단추 */
export const WAY_CHOICES: readonly { readonly value: MovingWay; readonly label: string }[] = [
  { value: 'unknown', label: '아직 몰라요' },
  ...HOUSE_DIRECTIONS.map((value) => ({ value, label: DIRECTION_NAMES[value] })),
];
/** 단추 아래의 도움말 */
export const WAY_HINT = '지금 집에서 새집을 바라본 쪽이에요. 지도에서 위쪽이 북쪽이에요.';
/** 뚜렷이 좋은 때가 없는 날의 말 */
export const NO_HOUR_NOTE = '크게 가릴 때가 없는 날이에요. 모두가 편한 때로 잡으세요.';

/** 시의 시계 시각: '오전 9시 30분~11시 30분', '오전 11시 30분~오후 1시 30분' */
export function hourRangeLabel(branch: Branch): string {
  const start = (FIRST_HOUR + BRANCHES.indexOf(branch) * HOURS_PER_BRANCH) % HOURS_PER_DAY;
  const end = (start + HOURS_PER_BRANCH) % HOURS_PER_DAY;
  const [from, to] = [start, end].map((hour) => spokenClock({ hour, minute: LATE_MINUTES }));
  const sameHalf = start < NOON_HOUR === end < NOON_HOUR && start < end;
  return `${from ?? ''}~${sameHalf ? (to ?? '').replace(/^오[전후] /u, '') : (to ?? '')}`;
}

/** 화면에 내는 시각 하나 */
export interface HourLine {
  readonly kind: 'best' | 'avoid';
  readonly range: string;
  readonly text: string;
}

/** 하루의 시각과 방향 */
export interface DayPlan {
  /** '예식을 올리는 때'. 시각을 고르지 않는 일은 null */
  readonly label: string | null;
  readonly hours: readonly HourLine[];
  /** 그날의 방향 한마디 */
  readonly way: string | null;
}

/** 방향을 이어 적는다: '남쪽과 남서쪽' */
function namesOf(directions: readonly HouseDirection[]): string {
  return directions.map((direction) => DIRECTION_NAMES[direction]).join('과 ');
}

/** 이사: 손이 있는 쪽. 가는 쪽과 겹치는 날은 풀이에서 이미 말한다 */
function movingLine(day: PickedDay, target: HouseDirection | null): string | null {
  const { directions } = guestDirections(day, DAYPICK_TABLES);
  if (directions.length === 0 || day.guestInWay) return null;
  return target === null
    ? `이날 손은 ${namesOf(directions)}에 있어요. 그쪽으로 가는 이사만 비켜 가세요.`
    : `이날 손은 ${namesOf(directions)}에 있어서 가시는 쪽과 겹치지 않아요.`;
}

/** 할 일에 맞는 방향 한마디 */
function wayLineOf(
  day: PickedDay,
  activity: DayActivity,
  target: HouseDirection | null,
): string | null {
  if (activity === 'moving') return movingLine(day, target);
  if (activity !== 'travel') return null;
  const { directions } = joyDirections(day, DAYPICK_TABLES);
  return `이날 기쁜 기운은 ${namesOf(directions)}에 머물러요. 갈 곳을 아직 못 정했다면 그쪽부터 살펴보세요.`;
}

/** 하루의 시각과 방향 */
export function dayPlanOf(
  day: PickedDay,
  activity: DayActivity,
  target: HouseDirection | null,
): DayPlan {
  const picks = pickHours(day, activity, DAYPICK_TABLES);
  const lineOf =
    (kind: HourLine['kind']) =>
    ({ branch, text }: HourPick): HourLine => ({ kind, range: hourRangeLabel(branch), text });
  return {
    label: picks?.label ?? null,
    hours: [
      ...(picks?.best.map(lineOf('best')) ?? []),
      ...(picks?.avoid ? [lineOf('avoid')(picks.avoid)] : []),
    ],
    way: wayLineOf(day, activity, target),
  };
}

/** 이사 가는 쪽의 풀이 하나 */
export interface WayAdvice {
  /** 해가 바뀌는 달에만: '2월 3일까지' */
  readonly period: string | null;
  readonly text: string;
}

/** 꺼리는 쪽으로 가야 할 때 해 볼 일 */
const BLOCKED_TIP =
  '꼭 이쪽이어야 한다면 이달에 권하는 날 가운데 고르세요. 좋은 까닭이 겹친 날에는 꺼리는 기운이 눌린다고 봐요.';
/** 한 방향에서 말하는 까닭의 수 */
const TOLD_REASON_COUNT = 2;

/** 한 해의 풀이. when은 '2027년에'나 '입춘 전까지' */
function adviceTextOf(year: number, when: string, target: HouseDirection | null): string {
  const readings = yearDirections(year, DAYPICK_TABLES);
  if (target === null) {
    const avoided = HOUSE_DIRECTIONS.filter((direction) =>
      readings.some(({ directions }) => directions.includes(direction)),
    ).map((direction) => DIRECTION_NAMES[direction]);
    return `${when} 이사를 조심하는 쪽은 ${avoided.join(', ')}이에요. 가는 쪽을 고르면 그 까닭과 어울리는 날을 함께 봐요.`;
  }
  const name = DIRECTION_NAMES[target];
  const reasons = readings.filter(({ directions }) => directions.includes(target));
  if (reasons.length === 0) {
    return `${name}은 ${when} 걸리는 것이 없어요. 손이 겹치는 날만 비켜 가면 돼요.`;
  }
  const told = reasons.slice(0, TOLD_REASON_COUNT).map(({ row }) => row.text);
  return [`${name}은 ${when} 조심하는 쪽이에요.`, ...told, BLOCKED_TIP].join(' ');
}

/** 보고 있는 날들의 해마다 하나. 입춘이 든 달에는 둘이 된다 */
export function wayAdviceOf(
  days: readonly PickedDay[],
  target: HouseDirection | null,
): readonly WayAdvice[] {
  const ordered = [...days].sort((a, b) => a.date.day - b.date.day);
  const years = [...new Set(ordered.map(directionYearOf))];
  const firstOfNext = ordered.find((day) => directionYearOf(day) !== years[0]);
  return years.map((year, index) => {
    // 1월부터 입춘까지는 지난해의 기운이라 달력의 해와 이름이 다르다
    const isOldYear = year !== ordered[0]?.date.year;
    const text = adviceTextOf(year, isOldYear ? '입춘 전까지' : `${String(year)}년에`, target);
    if (firstOfNext === undefined) return { period: null, text };
    const { month, day } = firstOfNext.date;
    const period = index === 0 ? `${String(day - 1)}일까지` : `${String(day)}일부터`;
    return { period: `${String(month)}월 ${period}`, text };
  });
}
