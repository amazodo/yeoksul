/**
 * 하루의 점수 (T13.5, FR-DP-08): 좋은 까닭과 꺼리는 까닭을 세어 한 점수로 모은다.
 * 어느 까닭이 있는지는 옛 책을 따르고, 몇 점씩 셀지는 이 서비스가 정한 기준이다 (화면의 참고 칸에 적는다).
 */
import type { DayActivity, DayActivityRow, DayItem } from '@yeoksul/knowledge';

import { fortuneScoreOf, NEUTRAL_SCORE, type FortuneScore } from '../fortune/score';
import { activityRowOf, type DaypickTables, type PickedDay } from './days';

/** 셈에 쓰는 점수. 60점에서 시작한다 */
export const DAY_SCORES = {
  good: 10,
  /** 좋은 까닭이 몇 가지뿐인 일(개업·계약)은 하나를 더 크게 센다 */
  rareGood: 15,
  avoid: -10,
  bright: 5,
  dark: -5,
  sonless: 5,
  /** 덕이 있는 날은 꺼리는 까닭 하나를 덜어 준다 */
  virtue: 10,
  /** 월파는 가장 크게 센다 */
  clash: -20,
  /** 이사 가는 쪽에 손이 와 있을 때 (T13.6) */
  guest: -10,
  /** 좋은 까닭 없이 꺼리는 까닭만 둘이 넘을 때 */
  onlyAvoid: -10,
} as const;
export type DayScorePart = keyof typeof DAY_SCORES;
/** 책에 적힌 좋은 까닭이 이보다 적으면 몇 가지뿐인 일로 본다 */
const RARE_GOOD_LIMIT = 6;

/** 꺼리는 까닭을 덜어 주는 덕 */
const VIRTUES: readonly DayItem[] = [
  'cheondeok',
  'woldeok',
  'cheondeokhap',
  'woldeokhap',
  'cheonsa',
];
/** 꺼리는 까닭이 겹쳤다고 보는 수 */
const HEAVY_AVOID_COUNT = 2;

/** 그 일에서 좋은 까닭 하나의 점수 */
export function goodPointsOf(activity: DayActivityRow): number {
  return activity.good.length < RARE_GOOD_LIMIT ? DAY_SCORES.rareGood : DAY_SCORES.good;
}

/** 하루의 점수와 셈한 내역 */
export interface DayScore {
  readonly result: FortuneScore;
  /** 까닭의 수 말고 더하거나 뺀 것 */
  readonly extras: readonly DayScorePart[];
}

/** 까닭의 수 말고 더하거나 뺄 것 */
function extrasOf(day: PickedDay, hasSonless: boolean): DayScorePart[] {
  const { good, avoid, god, sonless, guestInWay } = day;
  const checks: readonly (readonly [DayScorePart, boolean])[] = [
    [god.bright ? 'bright' : 'dark', true],
    ['sonless', sonless && hasSonless],
    ['guest', guestInWay],
    ['virtue', avoid.length > 0 && good.some((item) => VIRTUES.includes(item))],
    ['clash', avoid.includes('wolpa')],
    ['onlyAvoid', good.length === 0 && avoid.length >= HEAVY_AVOID_COUNT],
  ];
  return checks.filter(([, holds]) => holds).map(([part]) => part);
}

/** 할 일에 견준 하루의 점수 */
export function scoreDay(day: PickedDay, activityId: DayActivity, tables: DaypickTables): DayScore {
  const activity = activityRowOf(activityId, tables);
  const extras = extrasOf(day, activity.sonless !== undefined);
  const counted = day.good.length * goodPointsOf(activity) + day.avoid.length * DAY_SCORES.avoid;
  const added = extras.reduce((sum, part) => sum + DAY_SCORES[part], 0);
  return { result: fortuneScoreOf(NEUTRAL_SCORE + counted + added), extras };
}
