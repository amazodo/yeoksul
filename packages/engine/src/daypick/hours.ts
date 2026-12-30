/**
 * 그날의 시각 (T13.6, FR-DP-11): 하루의 열두 시에서 할 일에 좋은 때와 비워 둘 때를 고른다.
 * 시마다의 까닭은 day-hours 표, 황도와 흑도는 day-gods 표를 따르고, 몇 점씩 셀지는 이 서비스가 정한 기준이다.
 */
import {
  BRANCHES,
  STEMS,
  type Branch,
  type DayActivity,
  type DayGodRow,
  type DayHourRow,
} from '@yeoksul/knowledge';

import { itemAt, positiveModulo } from '../util/math';
import { activityRowOf, dayGodOf, type CalendarDay, type DaypickTables } from './days';

/** 시 하나의 까닭과 점수 */
export interface DayHourReading {
  readonly branch: Branch;
  readonly god: DayGodRow;
  readonly good: readonly DayHourRow[];
  readonly avoid: readonly DayHourRow[];
  readonly score: number;
}

/** 고른 시각 하나 */
export interface HourPick {
  readonly branch: Branch;
  readonly text: string;
}

/** 할 일에 견준 하루의 시각 */
export interface HourPicks {
  /** '예식을 올리는 때' */
  readonly label: string;
  /** 좋은 때. 좋은 차례이고 없을 수도 있다 */
  readonly best: readonly HourPick[];
  readonly avoid: HourPick | null;
}

/**
 * 셈에 쓰는 점수. 권34는 날과 부딪치는 시를 가장 크게 꺼리고 형과 오불우시를 그다음으로 보며,
 * 달과 부딪치는 시는 큰일에만 꺼린다
 */
const HOUR_SCORES = { bright: 2, dark: -2, good: 2, avoid: -2, clash: -6, monthClash: -2 } as const;
/** 좋은 때로 꼽는 낮은 쪽 끝 */
const BEST_FLOOR = 2;
const BEST_COUNT = 2;
/** 비워 둘 때로 꼽는 높은 쪽 끝 */
const AVOID_CEILING = -4;
/** 한 순은 열흘 */
const DECADE_DAYS = 10;
/** 맞은편 지지까지의 칸 수 */
const OPPOSITE_STEPS = 6;

/** 그 시가 까닭에 드는지 */
function holds(row: DayHourRow, hour: Branch, { ganji }: CalendarDay): boolean {
  const decade = Math.floor(ganji.index / DECADE_DAYS);
  const cells = [
    row.stems?.[STEMS.indexOf(ganji.stem)],
    row.branches?.[BRANCHES.indexOf(ganji.branch)],
    row.decades?.[decade],
  ];
  return cells.some((cell) => cell?.includes(hour) === true);
}

/** 달과 마주 부딪치는 시인지 */
function clashesMonth(hour: Branch, { monthBranch }: CalendarDay): boolean {
  const steps = BRANCHES.indexOf(hour) - BRANCHES.indexOf(monthBranch);
  return positiveModulo(steps, BRANCHES.length) === OPPOSITE_STEPS;
}

/** 까닭들의 점수 */
function hourScoreOf(reading: Omit<DayHourReading, 'score'>, day: CalendarDay): number {
  const { god, good, avoid, branch } = reading;
  const avoided = avoid.map(({ id }) =>
    id === 'dayClash' ? HOUR_SCORES.clash : HOUR_SCORES.avoid,
  );
  return (
    (god.bright ? HOUR_SCORES.bright : HOUR_SCORES.dark) +
    good.length * HOUR_SCORES.good +
    avoided.reduce((sum, points) => sum + points, 0) +
    (clashesMonth(branch, day) ? HOUR_SCORES.monthClash : 0)
  );
}

/** 시 하나를 읽는다. 할 일을 주지 않으면 까닭을 모두 본다 */
export function readDayHour(
  day: CalendarDay,
  branch: Branch,
  tables: DaypickTables,
  activity?: DayActivity,
): DayHourReading {
  const found = tables.hours.filter(
    (row) =>
      holds(row, branch, day) &&
      (activity === undefined || row.only === undefined || row.only.includes(activity)),
  );
  const reading = {
    branch,
    god: dayGodOf(day.ganji.branch, branch, tables),
    good: found.filter((row) => row.good),
    avoid: found.filter((row) => !row.good),
  };
  return { ...reading, score: hourScoreOf(reading, day) };
}

/** 좋은 때의 말. 앞에서 쓴 말은 되도록 되풀이하지 않는다 */
function bestTextOf({ good, god }: DayHourReading, used: readonly string[]): string {
  const texts = [...good.map((row) => row.text), god.hourText].filter((text) => text !== undefined);
  return texts.find((text) => !used.includes(text)) ?? texts[0] ?? '';
}

/** 좋은 차례로 고른 때 */
function bestOf(readings: readonly DayHourReading[]): HourPick[] {
  const best = readings
    .filter(({ score }) => score >= BEST_FLOOR)
    .sort((a, b) => b.score - a.score)
    .slice(0, BEST_COUNT);
  return best.reduce<HourPick[]>((picked, reading) => {
    const used = picked.map(({ text }) => text);
    return [...picked, { branch: reading.branch, text: bestTextOf(reading, used) }];
  }, []);
}

/** 비워 둘 때: 날과 부딪치는 때가 먼저이고, 없으면 꺼리는 까닭이 겹친 때 */
function avoidOf(readings: readonly DayHourReading[]): HourPick | null {
  const worst = readings
    .filter(({ avoid, score }) => avoid.length > 0 && score <= AVOID_CEILING)
    .sort((a, b) => a.score - b.score)[0];
  const reason = worst?.avoid.find(({ id }) => id === 'dayClash') ?? worst?.avoid[0];
  return worst === undefined || reason === undefined
    ? null
    : { branch: worst.branch, text: reason.text };
}

/** 할 일을 흔히 하는 시각 안에서 좋은 때와 비워 둘 때. 시각을 고르지 않는 일은 null */
export function pickHours(
  day: CalendarDay,
  activityId: DayActivity,
  tables: DaypickTables,
): HourPicks | null {
  const { hours } = activityRowOf(activityId, tables);
  if (hours === undefined) return null;
  const from = BRANCHES.indexOf(hours.from);
  const count = BRANCHES.indexOf(hours.to) - from + 1;
  const readings = Array.from({ length: count }, (_, index) =>
    readDayHour(day, itemAt(BRANCHES, from + index), tables, activityId),
  );
  return { label: hours.label, best: bestOf(readings), avoid: avoidOf(readings) };
}
