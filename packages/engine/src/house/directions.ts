/**
 * 집의 방향 (T15.5, FR-HS-06~07): 팔택의 여덟 가지 짝과 본명괘를 셈한다.
 * 두 방향의 괘를 아래 줄부터 견줘 다른 줄의 모양으로 짝을 정한다. 표는 '@yeoksul/knowledge/house'에서 받아 넘긴다.
 */
import type {
  HouseDirection,
  HouseDirectionRow,
  HouseKindRow,
  HouseMountainRow,
  HouseSideRow,
  HouseStarRow,
  HouseStarShapeRow,
  HouseStarTimeRow,
  HouseYearStarRow,
  HOUSE_DIRECTIONS,
} from '@yeoksul/knowledge';

import type { Sex } from '../types/input';
import { itemAt } from '../util/math';

/** 집 살펴보기에 쓰는 표 */
export interface HouseTables {
  readonly directions: readonly HouseDirectionRow[];
  readonly stars: readonly HouseStarRow[];
  readonly mountains: readonly HouseMountainRow[];
  readonly kinds: readonly HouseKindRow[];
  readonly sides: readonly HouseSideRow[];
  readonly times: readonly HouseStarTimeRow[];
  readonly shapes: readonly HouseStarShapeRow[];
  readonly yearStars: readonly HouseYearStarRow[];
}

/** 구궁의 차례 1~9에 놓이는 방향. 5는 가운데라 성별에 따라 곤괘나 간괘로 간다 */
const PALACE_DIRECTIONS: readonly (HouseDirection | null)[] = [
  'north',
  'southwest',
  'east',
  'southeast',
  null,
  'northwest',
  'west',
  'northeast',
  'south',
];
const PALACE_COUNT = 9;
/** 남자는 이 수에서 해의 수를 빼고, 여자는 해의 수에 더한다 */
const MALE_BASE = 11;
const FEMALE_BASE = 4;
/** 가운데(5)가 나왔을 때 가는 자리 */
const CENTER_DIRECTIONS: Readonly<Record<Sex, HouseDirection>> = {
  male: 'southwest',
  female: 'northeast',
};
const DECIMAL = 10;
/** 여덟 방향에서 반 바퀴 */
const HALF_TURN = 4;

/** 방향의 행 */
export function directionRowOf(id: HouseDirection, tables: HouseTables): HouseDirectionRow {
  const row = tables.directions.find((item) => item.id === id);
  if (row === undefined) throw new Error(`방향 표에 없습니다: ${id}`);
  return row;
}

/** 마주 보는 방향 */
export function oppositeDirection(
  id: HouseDirection,
  directions: typeof HOUSE_DIRECTIONS,
): HouseDirection {
  return itemAt(directions, (directions.indexOf(id) + HALF_TURN) % directions.length);
}

/** 두 방향의 짝: 기준이 되는 괘에서 본 여덟 가지 가운데 하나 */
export function houseStarOf(
  from: HouseDirection,
  to: HouseDirection,
  tables: HouseTables,
): HouseStarRow {
  const base = directionRowOf(from, tables).lines;
  const flips = directionRowOf(to, tables).lines.map((line, index) =>
    line === base[index] ? 0 : 1,
  );
  const row = tables.stars.find((star) => star.flips.join('') === flips.join(''));
  if (row === undefined) throw new Error(`팔택 표에 없습니다: ${from} ${to}`);
  return row;
}

/** 자리 숫자를 한 자리가 될 때까지 더한다 (1984 → 22 → 4) */
function digitRootOf(year: number): number {
  const sum = Array.from(String(year), Number).reduce((total, digit) => total + digit, 0);
  return sum < DECIMAL ? sum : digitRootOf(sum);
}

/** 본명괘의 방향. 해는 입춘에 바뀌는 사주의 해를 넣는다 */
export function birthGuaOf(year: number, sex: Sex): HouseDirection {
  const root = digitRootOf(year);
  const value = sex === 'male' ? MALE_BASE - root : FEMALE_BASE + root;
  const palace = ((value - 1) % PALACE_COUNT) + 1;
  return itemAt(PALACE_DIRECTIONS, palace - 1) ?? CENTER_DIRECTIONS[sex];
}
