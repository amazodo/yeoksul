/**
 * 지은 때와 앉은 방향 (T15.4, FR-HS-10): 스무 해마다 바뀌는 운과 24방위로 집에 아홉 별을 놓는다 (현공비성).
 * 별을 놓는 차례와 음양은 house-mountains 표를 따른다. 표는 '@yeoksul/knowledge/house'에서 받아 넘긴다.
 */
import type {
  HouseDirection,
  HouseMountainRow,
  HouseStarShapeRow,
  HouseStarTimeRow,
} from '@yeoksul/knowledge';

import { itemAt, positiveModulo } from '../util/math';

/** 한 자리의 각도 */
const MOUNTAIN_DEGREES = 15;
const FULL_CIRCLE = 360;
/** 자리의 가운데에서 이만큼까지가 하괘. 벗어나면 체괘의 별을 쓴다 */
export const HOUSE_CENTER_DEGREES = 4.5;
/** 스물네 자리에서 반 바퀴 */
const HALF_TURN = 12;
const STAR_COUNT = 9;
/** 가운데의 별. 본디 자리가 없다 */
const CENTER_STAR = 5;
/** 1운이 시작한 해와 한 운의 햇수 */
const FIRST_PERIOD_YEAR = 1864;
const PERIOD_YEARS = 20;

/** 별이 나아가는 차례: 가운데 다음부터 여덟 방향. 5가 가운데일 때의 자리가 별의 본디 자리다 */
export const STAR_PATH: readonly HouseDirection[] = [
  'northwest',
  'west',
  'northeast',
  'south',
  'north',
  'southwest',
  'east',
  'southeast',
];

/** 1~9로 돌린 별 */
function starOf(value: number): number {
  return positiveModulo(value - 1, STAR_COUNT) + 1;
}

/** 어느 해의 운 1~9. 해는 입춘에 바뀐다 */
export function housePeriodOf(year: number): number {
  return starOf(Math.floor((year - FIRST_PERIOD_YEAR) / PERIOD_YEARS) + 1);
}

/** 그 해가 든 운이 시작한 해 */
export function periodStartOf(year: number): number {
  return year - positiveModulo(year - FIRST_PERIOD_YEAR, PERIOD_YEARS);
}

/** 가운데 별 하나로 여덟 방향에 별을 놓는다 */
export function starsFrom(
  center: number,
  forward: boolean,
): Readonly<Record<HouseDirection, number>> {
  const cells = STAR_PATH.map((direction, index) => {
    const step = forward ? index + 1 : -(index + 1);
    return [direction, starOf(center + step)] as const;
  });
  return Object.fromEntries(cells) as Record<HouseDirection, number>;
}

/** 나침반 각도가 가리키는 자리와, 가운데에서 벗어나 체괘를 쓰는지 */
export interface MountainReading {
  readonly mountain: HouseMountainRow;
  readonly isEdge: boolean;
}

/** 각도의 자리 (정북 0도, 시계 방향) */
export function mountainAt(degree: number, mountains: readonly HouseMountainRow[]) {
  const turned = positiveModulo(degree, FULL_CIRCLE);
  const index = Math.round(turned / MOUNTAIN_DEGREES);
  return {
    mountain: itemAt(mountains, index % mountains.length),
    isEdge: Math.abs(turned - index * MOUNTAIN_DEGREES) > HOUSE_CENTER_DEGREES,
  } satisfies MountainReading;
}

/** 마주 보는 자리 */
export function oppositeMountain(
  mountain: HouseMountainRow,
  mountains: readonly HouseMountainRow[],
): HouseMountainRow {
  return itemAt(mountains, (mountains.indexOf(mountain) + HALF_TURN) % mountains.length);
}

/** 집에 놓인 별: 산성(사람)과 향성(재물) */
export interface FlyingChart {
  readonly period: number;
  readonly sitting: HouseMountainRow;
  readonly facing: HouseMountainRow;
  readonly isEdge: boolean;
  /** 가운데에 든 산성과 향성 */
  readonly centers: { readonly person: number; readonly money: number };
  readonly person: Readonly<Record<HouseDirection, number>>;
  readonly money: Readonly<Record<HouseDirection, number>>;
}

/** 운의 별이 가운데 들 때의 별과 도는 방향. 5는 본디 자리가 없어 앉은 자리의 음양을 쓴다 */
function centerOf(
  star: number,
  own: HouseMountainRow,
  options: { readonly isEdge: boolean; readonly mountains: readonly HouseMountainRow[] },
): { center: number; forward: boolean } {
  if (star === CENTER_STAR) return { center: star, forward: own.forward };
  const home = STAR_PATH.find((direction) => starsFrom(CENTER_STAR, true)[direction] === star);
  const guide = options.mountains.find(
    (item) => item.direction === home && item.dragon === own.dragon,
  );
  if (guide === undefined) throw new Error(`24방위 표에 없습니다: ${String(star)}`);
  return { center: options.isEdge ? guide.substitute : star, forward: guide.forward };
}

/** 집 앞의 각도와 지은 때의 운으로 별을 놓는다 */
export function flyingChartOf(
  degree: number,
  period: number,
  mountains: readonly HouseMountainRow[],
): FlyingChart {
  const { mountain: facing, isEdge } = mountainAt(degree, mountains);
  const sitting = oppositeMountain(facing, mountains);
  const base = starsFrom(period, true);
  const options = { isEdge, mountains };
  const person = centerOf(base[sitting.direction], sitting, options);
  const money = centerOf(base[facing.direction], facing, options);
  return {
    period,
    sitting,
    facing,
    isEdge,
    centers: { person: person.center, money: money.center },
    person: starsFrom(person.center, person.forward),
    money: starsFrom(money.center, money.forward),
  };
}

/** 앞뒤에 놓인 운의 별로 집의 모양을 정한다 */
export function starShapeOf(
  chart: FlyingChart,
  shapes: readonly HouseStarShapeRow[],
): HouseStarShapeRow {
  const { period, person, money, sitting, facing } = chart;
  const behind = { person: person[sitting.direction], money: money[sitting.direction] };
  const ahead = { person: person[facing.direction], money: money[facing.direction] };
  const places: readonly (readonly [HouseStarShapeRow['id'], boolean])[] = [
    ['fair', behind.person === period && ahead.money === period],
    ['front', ahead.person === period && ahead.money === period],
    ['back', behind.person === period && behind.money === period],
    ['turned', ahead.person === period && behind.money === period],
  ];
  const id = places.find(([, isHere]) => isHere)?.[0] ?? 'spread';
  const row = shapes.find((item) => item.id === id);
  if (row === undefined) throw new Error(`집의 모양 표에 없습니다: ${id}`);
  return row;
}

/** 집이 타고난 기운이 이어지는 햇수: 향성의 가운데 별이 지금의 운이 될 때까지 (지운) */
export function houseSpanOf({ period, centers }: FlyingChart): number {
  return starOf(centers.money - period) * PERIOD_YEARS;
}

/** 별이 지금의 운에서 맞은 때 */
export function starTimeOf(
  star: number,
  nowPeriod: number,
  times: readonly HouseStarTimeRow[],
): HouseStarTimeRow {
  const offset = positiveModulo(star - nowPeriod, STAR_COUNT);
  const row = times.find((item) => item.offsets.includes(offset));
  if (row === undefined) throw new Error(`별의 때 표에 없습니다: ${String(offset)}`);
  return row;
}

/** 그 별이 놓인 쪽. 가운데 들었으면 null */
export function directionOfStar(
  star: number,
  cells: Readonly<Record<HouseDirection, number>>,
): HouseDirection | null {
  return STAR_PATH.find((direction) => cells[direction] === star) ?? null;
}
