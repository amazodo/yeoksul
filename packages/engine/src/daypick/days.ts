/**
 * 날 고르기 (T13.2, FR-DP-01~04): 한 달의 날마다 건제와 날의 신살을 찾아, 할 일에 좋다고 본 까닭과
 * 꺼리는 까닭을 모은다. 표는 '@yeoksul/knowledge/daypick'에서 받아 넘긴다. 점수는 score.ts, 풀이는 explain.ts.
 */
import {
  BRANCHES,
  type Branch,
  type DayActivity,
  type DayActivityRow,
  type DayDirectionRow,
  type DayGodRow,
  type DayHourRow,
  type DayItem,
  type DayOfficerRow,
  type DayStarRow,
  type DayWishRow,
  type DayWordRow,
  type HouseDirection,
} from '@yeoksul/knowledge';

import { calendarDateOf, epochDayOf } from '../calendar/gregorian';
import { solarToLunar } from '../calendar/lunar';
import { jeolOnOrBefore } from '../calendar/solar-terms';
import type { Ganji } from '../ganji/sexagenary';
import { dayPillarOf } from '../pillars/four-pillars';
import type { CalendarDate, LunarDate } from '../types/calendar';
import { itemAt, positiveModulo } from '../util/math';
import { guestDirections } from './directions';

/** 날 고르기에 쓰는 표 */
export interface DaypickTables {
  readonly officers: readonly DayOfficerRow[];
  readonly stars: readonly DayStarRow[];
  readonly activities: readonly DayActivityRow[];
  readonly gods: readonly DayGodRow[];
  readonly words: readonly DayWordRow[];
  readonly wishes: readonly DayWishRow[];
  readonly hours: readonly DayHourRow[];
  readonly directions: readonly DayDirectionRow[];
}

/** 하루의 달력 정보: 할 일과 상관없는 것 */
export interface CalendarDay {
  readonly date: CalendarDate;
  /** 0 일요일 ~ 6 토요일 */
  readonly weekday: number;
  readonly ganji: Ganji;
  /** 월건. 절이 드는 날은 하루 모두 새 달로 센다 */
  readonly monthBranch: Branch;
  readonly officer: DayOfficerRow;
  /** 황도와 흑도의 열두 신 가운데 하나 */
  readonly god: DayGodRow;
  /** 음력 표의 범위 밖이면 null */
  readonly lunar: LunarDate | null;
  /** 손 없는 날: 음력 끝자리가 9나 0 */
  readonly sonless: boolean;
}

/** 할 일에 견준 하루 */
export interface PickedDay extends CalendarDay {
  readonly good: readonly DayItem[];
  readonly avoid: readonly DayItem[];
  /** 고른 쪽에 손이 와 있는지. 쪽을 고르지 않으면 false (T13.6) */
  readonly guestInWay: boolean;
}

const HOUR_MS = 3_600_000;
const KOREA_OFFSET_HOURS = 9;
const DAY_MS = 86_400_000;
/** 한국 표준시 (UTC+9) */
const KOREA_OFFSET_MS = KOREA_OFFSET_HOURS * HOUR_MS;
const DAYS_PER_WEEK = 7;
/** 1970-01-01은 목요일 */
const EPOCH_WEEKDAY = 4;
const MONTHS_PER_YEAR = 12;
/** 표의 첫 칸은 寅월 */
const FIRST_MONTH_BRANCH_INDEX = BRANCHES.indexOf('寅');
/** 손이 방향을 옮기는 주기. 마지막 두 날(9와 10)에는 손이 없다 */
const SON_CYCLE_DAYS = 10;
const SON_ACTIVE_DAYS = 8;

/** 그날의 월건: 한국 시각으로 그날이 끝나기 전에 든 마지막 절 (交節 날은 새 달) */
export function monthBranchOfDate(date: CalendarDate): Branch {
  const lastMoment = (epochDayOf(date) + 1) * DAY_MS - KOREA_OFFSET_MS - 1;
  const { term } = jeolOnOrBefore({ epochMilliseconds: lastMoment });
  return term.monthBranch;
}

/** 월건과 일지로 건제를 찾는다: 같은 지지가 建 */
function officerOf(month: Branch, day: Branch, tables: DaypickTables): DayOfficerRow {
  const steps = BRANCHES.indexOf(day) - BRANCHES.indexOf(month);
  return itemAt(tables.officers, positiveModulo(steps, BRANCHES.length));
}

/** 청룡이 드는 지지는 子월의 申에서 시작해 달마다 두 칸씩 옮긴다 */
const FIRST_GOD_BRANCH_INDEX = BRANCHES.indexOf('申');
const GOD_STEP_PER_MONTH = 2;

/** 황도·흑도의 신을 찾는다. 날은 월건과 일지로, 시는 일지와 시지로 같은 규칙을 쓴다 (T13.6) */
export function dayGodOf(month: Branch, day: Branch, tables: DaypickTables): DayGodRow {
  const start = FIRST_GOD_BRANCH_INDEX + BRANCHES.indexOf(month) * GOD_STEP_PER_MONTH;
  return itemAt(tables.gods, positiveModulo(BRANCHES.indexOf(day) - start, BRANCHES.length));
}

/** 하루의 달력 정보 */
export function calendarDayOf(date: CalendarDate, tables: DaypickTables): CalendarDay {
  const ganji = dayPillarOf(date);
  const monthBranch = monthBranchOfDate(date);
  const lunar = solarToLunar(date);
  return {
    date,
    weekday: positiveModulo(epochDayOf(date) + EPOCH_WEEKDAY, DAYS_PER_WEEK),
    ganji,
    monthBranch,
    officer: officerOf(monthBranch, ganji.branch, tables),
    god: dayGodOf(monthBranch, ganji.branch, tables),
    lunar: lunar.ok ? lunar.value : null,
    sonless: lunar.ok && (lunar.value.day - 1) % SON_CYCLE_DAYS >= SON_ACTIVE_DAYS,
  };
}

/** 이어 적은 간지에 그날이 있는지 ('庚申辛酉') */
function includesGanji(cell: string, { stem, branch }: Ganji): boolean {
  const pair = `${stem}${branch}`;
  return Array.from({ length: cell.length / pair.length }, (_, index) =>
    cell.slice(index * pair.length, (index + 1) * pair.length),
  ).includes(pair);
}

/** 그날이 신살의 날인지: 적힌 조건이 모두 맞아야 한다 */
export function hasDayStar(star: DayStarRow, monthBranch: Branch, ganji: Ganji): boolean {
  const month = positiveModulo(
    BRANCHES.indexOf(monthBranch) - FIRST_MONTH_BRANCH_INDEX,
    MONTHS_PER_YEAR,
  );
  return (
    (star.stems === undefined || itemAt(star.stems, month).includes(ganji.stem)) &&
    (star.branches === undefined || itemAt(star.branches, month).includes(ganji.branch)) &&
    (star.ganji === undefined || includesGanji(itemAt(star.ganji, month), ganji))
  );
}

/** 할 일의 행 */
export function activityRowOf(id: DayActivity, tables: DaypickTables): DayActivityRow {
  const activity = tables.activities.find((row) => row.id === id);
  if (activity === undefined) throw new Error(`할 일 표에 없습니다: ${id}`);
  return activity;
}

/** 할 일의 까닭을 찾아 붙인다 */
export function pickDay(
  day: CalendarDay,
  activityId: DayActivity,
  tables: DaypickTables,
  target: HouseDirection | null = null,
): PickedDay {
  const activity = activityRowOf(activityId, tables);
  const items = new Set<DayItem>([
    day.officer.id,
    ...tables.stars
      .filter((star) => hasDayStar(star, day.monthBranch, day.ganji))
      .map((star) => star.id),
  ]);
  const good = activity.good.filter((item) => items.has(item));
  const avoid = activity.avoid.filter((item) => items.has(item));
  const guestInWay = target !== null && guestDirections(day, tables).directions.includes(target);
  return { ...day, good, avoid, guestInWay };
}

/** 양력 한 달의 모든 날 (FR-DP-01) */
export function pickDaysOfMonth(
  { year, month }: Pick<CalendarDate, 'year' | 'month'>,
  activityId: DayActivity,
  tables: DaypickTables,
  target: HouseDirection | null = null,
): PickedDay[] {
  const first = epochDayOf({ year, month, day: 1 });
  const next = epochDayOf({ year, month: month + 1, day: 1 });
  return Array.from({ length: next - first }, (_, index) =>
    pickDay(calendarDayOf(calendarDateOf(first + index), tables), activityId, tables, target),
  );
}
