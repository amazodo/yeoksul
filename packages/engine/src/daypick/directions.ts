/**
 * 이사와 먼 길의 방향 (T13.6, FR-DP-12): 해마다 꺼리는 쪽과 날마다 손이 가는 쪽을 찾는다.
 * 이름과 방향은 day-directions 표를 따르고, 해는 입춘에 바뀐다.
 */
import {
  BRANCHES,
  STEMS,
  type Branch,
  type DayDirectionRow,
  type HouseDirection,
} from '@yeoksul/knowledge';

import { itemAt, positiveModulo } from '../util/math';
import type { CalendarDay, DaypickTables } from './days';

/** 서기 4년이 甲子년 */
const CYCLE_START_YEAR = 4;
/** 입춘은 양력 2월에 든다 */
const NEW_YEAR_MONTH = 2;
/** 입춘 앞의 두 달 */
const LAST_MONTH_BRANCHES: readonly Branch[] = ['子', '丑'];
const GUEST_CYCLE_DAYS = 10;

/** 입춘에 바뀌는 해 */
export function directionYearOf({
  date,
  monthBranch,
}: Pick<CalendarDay, 'date' | 'monthBranch'>): number {
  const beforeNewYear = date.month <= NEW_YEAR_MONTH && LAST_MONTH_BRANCHES.includes(monthBranch);
  return beforeNewYear ? date.year - 1 : date.year;
}

/** 그 해의 지지 */
export function yearBranchOfYear(year: number): Branch {
  return itemAt(BRANCHES, positiveModulo(year - CYCLE_START_YEAR, BRANCHES.length));
}

/** 방향 하나와 그 이름 */
export interface DirectionReading {
  readonly row: DayDirectionRow;
  readonly directions: readonly HouseDirection[];
}

/** 해마다 꺼리는 쪽. 크게 꺼리는 것부터 */
export function yearDirections(year: number, tables: DaypickTables): DirectionReading[] {
  const branch = BRANCHES.indexOf(yearBranchOfYear(year));
  return tables.directions.flatMap((row) =>
    row.years === undefined ? [] : [{ row, directions: itemAt(row.years, branch) }],
  );
}

/** 이름으로 찾은 방향의 행 */
function rowOf(id: DayDirectionRow['id'], tables: DaypickTables): DayDirectionRow {
  const row = tables.directions.find((item) => item.id === id);
  if (row === undefined) throw new Error(`방향 표에 없습니다: ${id}`);
  return row;
}

/** 그날 손이 있는 쪽. 음력을 모르거나 손 없는 날이면 빈다 */
export function guestDirections(day: CalendarDay, tables: DaypickTables): DirectionReading {
  const row = rowOf('guest', tables);
  const cell = day.lunar === null ? undefined : (day.lunar.day - 1) % GUEST_CYCLE_DAYS;
  return { row, directions: cell === undefined ? [] : (row.lunarDays?.[cell] ?? []) };
}

/** 그날의 기쁜 쪽 */
export function joyDirections(day: CalendarDay, tables: DaypickTables): DirectionReading {
  const row = rowOf('joy', tables);
  return { row, directions: row.stems?.[STEMS.indexOf(day.ganji.stem)] ?? [] };
}
