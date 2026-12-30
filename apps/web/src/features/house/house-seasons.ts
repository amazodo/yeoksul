/**
 * 올해와 이번 달의 쪽 (T15.4, FR-HS-11): 반기는 쪽, 공사를 미루는 쪽, 이번 달에 손보기 좋은 쪽.
 * 해는 입춘에, 달은 절기에 바뀐다.
 */
import {
  directionYearOf,
  monthBranchOfDate,
  monthSidesOf,
  yearBranchOfYear,
  yearSidesOf,
  type CalendarDate,
  type YearSide,
} from '@yeoksul/engine';
import type { HouseDirection } from '@yeoksul/knowledge';

import { DIRECTION_LABELS } from './house-questions';
import { HOUSE_TABLES } from './house-tables';

/** 가장 조용히 두는 별: 오황 */
const QUIET_STAR = 5;

/** 쪽 하나와 풀이 */
export interface SeasonSide {
  readonly side: string;
  readonly text: string;
}

/** 올해와 이번 달의 쪽 */
export interface HouseSeasons {
  readonly year: number;
  readonly good: readonly SeasonSide[];
  /** 공사를 미루는 쪽과 조용히 두는 쪽 */
  readonly quiet: readonly SeasonSide[];
  readonly month: string;
}

/** 입춘에 바뀌는 올해 */
export function houseYearOf(today: CalendarDate): number {
  return directionYearOf({ date: today, monthBranch: monthBranchOfDate(today) });
}

/** 크게 건드리지 않는 쪽인지 */
function isGuarded({ guards, star }: YearSide): boolean {
  return guards.length > 0 || star.star === QUIET_STAR;
}

const namesOf = (directions: readonly HouseDirection[]) =>
  directions.map((direction) => DIRECTION_LABELS[direction]).join('과 ');

/** 조용히 두는 쪽: 공사를 미루는 쪽을 묶고, 나머지는 별의 말을 쓴다 */
function quietSidesOf(sides: readonly YearSide[]): SeasonSide[] {
  const guarded = sides.filter(isGuarded).map((side) => DIRECTION_LABELS[side.direction]);
  const heavy = sides.filter((side) => side.star.kind === 'quiet' && !isGuarded(side));
  return [
    {
      side: guarded.join(', '),
      text: '벽을 트거나 못을 박는 큰 공사는 미루고, 청소와 정리만 하며 조용히 두세요.',
    },
    ...heavy.map(({ direction, star }) => ({
      side: DIRECTION_LABELS[direction],
      text: star.text ?? '',
    })),
  ];
}

/** 이번 달의 한마디. 손보기 좋은 쪽이 올해 조용히 두는 쪽이면 함께 말한다 */
function monthTextOf(today: CalendarDate, sides: readonly YearSide[]): string {
  const { rising, resting } = monthSidesOf(monthBranchOfDate(today), HOUSE_TABLES.mountains);
  const between = (directions: readonly HouseDirection[]) =>
    directions.length > 1 ? `${namesOf(directions)} 사이` : namesOf(directions);
  const text = `이번 달에 손보기 좋은 쪽은 ${between(rising)}이에요. 고치거나 가구를 옮길 일이 있으면 이쪽부터 시작하고, ${between(resting)}${directionsTopic(resting)} 다음 달로 미루세요.`;
  const overlaps = sides.some(
    (side) => rising.includes(side.direction) && (isGuarded(side) || side.star.kind === 'quiet'),
  );
  return overlaps ? `${text} 다만 올해 조용히 두는 쪽이기도 하니 작은 손질까지만 하세요.` : text;
}

/** '남쪽은', '남쪽과 서쪽 사이는' */
function directionsTopic(directions: readonly HouseDirection[]): string {
  return directions.length > 1 ? '는' : '은';
}

/** 올해와 이번 달의 쪽 */
export function houseSeasonsOf(today: CalendarDate): HouseSeasons {
  const year = houseYearOf(today);
  const sides = yearSidesOf({ year, branch: yearBranchOfYear(year) }, HOUSE_TABLES);
  return {
    year,
    good: sides
      .filter((side) => side.star.kind === 'good' && !isGuarded(side))
      .map(({ direction, star }) => ({
        side: DIRECTION_LABELS[direction],
        text: star.text ?? '',
      })),
    quiet: quietSidesOf(sides),
    month: monthTextOf(today, sides),
  };
}
