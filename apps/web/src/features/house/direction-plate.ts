/** 집 살펴보기의 방위판 (T16.4): 고른 방향과 나에게 맞는 방향을 여덟 방위 칸에 놓는다 */
import type { HousePlace } from '@yeoksul/engine';
import type { HouseDirection } from '@yeoksul/knowledge';

import { DIRECTION_LABELS } from './house-questions';
import { personDirectionsOf, type HouseForm } from './house-view';

/** 판에 적는 짧은 이름 */
const PLACE_NAMES: readonly (readonly [HousePlace, string])[] = [
  ['window', '거실 창'],
  ['door', '현관'],
  ['bedroom', '안방'],
  ['kitchen', '부엌'],
  ['head', '머리맡'],
];

/** 북쪽을 위에 둔 세 줄 세 칸. 가운데(null)는 우리 집이다 */
const PLATE_ORDER: readonly (HouseDirection | null)[] = [
  'northwest',
  'north',
  'northeast',
  'west',
  null,
  'east',
  'southwest',
  'south',
  'southeast',
];

/** 방위 한 칸 */
export interface DirectionCell {
  readonly direction: HouseDirection;
  readonly label: string;
  /** 이쪽에 있는 자리 */
  readonly places: readonly string[];
  /** 나에게 맞는 방향인지 (태어난 해를 고르지 않았으면 false) */
  readonly fitsPerson: boolean;
}

/** 방위판의 아홉 칸. 가운데는 null */
export function directionPlateOf({ places, person }: HouseForm): (DirectionCell | null)[] {
  const fitting = new Set(
    person === null
      ? []
      : personDirectionsOf(person)
          .filter((item) => item.isGood)
          .map((item) => item.direction),
  );
  return PLATE_ORDER.map((direction) => {
    if (direction === null) return null;
    const label = DIRECTION_LABELS[direction];
    return {
      direction,
      label,
      places: PLACE_NAMES.filter(([id]) => places[id] === direction).map(([, name]) => name),
      fitsPerson: fitting.has(label),
    };
  });
}
