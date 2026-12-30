/**
 * 해와 달의 쪽 (T15.4, FR-HS-11): 해마다 자리를 옮기는 아홉 별과 공사를 미루는 쪽, 달마다 손보기 좋은 쪽.
 * 해는 입춘에, 달은 절기에 바뀐다.
 */
import { BRANCHES, HOUSE_DIRECTIONS } from '@yeoksul/knowledge';
import type {
  Branch,
  HouseDirection,
  HouseMountainRow,
  HouseYearStarRow,
} from '@yeoksul/knowledge';

import { itemAt, positiveModulo } from '../util/math';
import { oppositeDirection } from './directions';
import { starsFrom } from './flying';

/** 1984년(甲子)에 七赤이 가운데 든다 */
const BASE_YEAR = 1984;
const BASE_STAR = 7;
const STAR_COUNT = 9;
/** 삼합의 네 무리에서 가장 힘 있는 지지: 子·酉·午·卯 */
const FRAME_PEAKS: readonly Branch[] = ['子', '酉', '午', '卯'];
/** 정월은 寅월 */
const FIRST_MONTH = BRANCHES.indexOf('寅');
/** 달마다 두 자리씩 나아간다 */
const MOUNTAINS_PER_MONTH = 2;
const HALF_YEAR = 6;

/** 그 해에 가운데 드는 별 1~9 */
export function yearStarOf(year: number): number {
  return positiveModulo(BASE_STAR - 1 - (year - BASE_YEAR), STAR_COUNT) + 1;
}

/** 해의 한 쪽: 놓인 별과 공사를 미루는 까닭 */
export interface YearSide {
  readonly direction: HouseDirection;
  readonly star: HouseYearStarRow;
  /** 태세·세파·삼살 */
  readonly guards: readonly string[];
}

/** 지지의 쪽 */
function branchDirection(branch: Branch, mountains: readonly HouseMountainRow[]): HouseDirection {
  const row = mountains.find((item) => item.id === branch);
  if (row === undefined) throw new Error(`24방위 표에 없습니다: ${branch}`);
  return row.direction;
}

/** 그 해의 태세·세파·삼살이 드는 쪽 */
function yearGuardsOf(branch: Branch, mountains: readonly HouseMountainRow[]) {
  const seat = branchDirection(branch, mountains);
  const peak = itemAt(FRAME_PEAKS, BRANCHES.indexOf(branch) % FRAME_PEAKS.length);
  return [
    ['태세', seat],
    ['세파', oppositeDirection(seat, HOUSE_DIRECTIONS)],
    ['삼살', oppositeDirection(branchDirection(peak, mountains), HOUSE_DIRECTIONS)],
  ] as const;
}

/** 해의 여덟 쪽, 북쪽부터 */
export function yearSidesOf(
  { year, branch }: { readonly year: number; readonly branch: Branch },
  tables: {
    readonly mountains: readonly HouseMountainRow[];
    readonly yearStars: readonly HouseYearStarRow[];
  },
): YearSide[] {
  const stars = starsFrom(yearStarOf(year), true);
  const guards = yearGuardsOf(branch, tables.mountains);
  return HOUSE_DIRECTIONS.map((direction) => ({
    direction,
    star: itemAt(tables.yearStars, stars[direction] - 1),
    guards: guards.filter(([, side]) => side === direction).map(([name]) => name),
  }));
}

/** 두 자리가 걸치는 쪽 (하나 또는 둘) */
function sidesOfMonth(index: number, mountains: readonly HouseMountainRow[]): HouseDirection[] {
  const start = index * MOUNTAINS_PER_MONTH;
  const sides = mountains.slice(start, start + MOUNTAINS_PER_MONTH).map((row) => row.direction);
  return [...new Set(sides)];
}

/** 달마다 손보기 좋은 쪽(생기)과 그대로 두는 쪽(사기). 정월에 子·癸에서 시작해 두 자리씩 돈다 */
export function monthSidesOf(
  monthBranch: Branch,
  mountains: readonly HouseMountainRow[],
): { readonly rising: readonly HouseDirection[]; readonly resting: readonly HouseDirection[] } {
  const index = positiveModulo(BRANCHES.indexOf(monthBranch) - FIRST_MONTH, BRANCHES.length);
  return {
    rising: sidesOfMonth(index, mountains),
    resting: sidesOfMonth((index + HALF_YEAR) % BRANCHES.length, mountains),
  };
}
