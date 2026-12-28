import { describe, expect, it } from 'vitest';

import { directionPlateOf } from './direction-plate';
import { EMPTY_HOUSE_FORM } from './house-view';

/** 한 방위의 칸 */
function cellOf(plate: ReturnType<typeof directionPlateOf>, direction: string) {
  return plate.find((cell) => cell?.direction === direction);
}

describe('집 방위판', () => {
  it('북쪽이 가운데 위, 우리 집이 가운데다. 고르기 전에는 비어 있다', () => {
    const plate = directionPlateOf(EMPTY_HOUSE_FORM);
    expect(plate).toHaveLength(9);
    expect(plate[1]?.label).toBe('북쪽');
    expect(plate[4]).toBeNull();
    expect(plate.every((cell) => (cell?.places.length ?? 0) === 0)).toBe(true);
    expect(plate.some((cell) => cell?.fitsPerson)).toBe(false);
  });

  it('고른 자리가 그 방위에 놓이고, 같은 쪽이면 함께 놓인다', () => {
    const plate = directionPlateOf({
      ...EMPTY_HOUSE_FORM,
      places: { window: 'south', door: 'north', kitchen: 'north' },
    });
    expect(cellOf(plate, 'south')?.places).toEqual(['거실 창']);
    expect(cellOf(plate, 'north')?.places).toEqual(['현관', '부엌']);
  });

  it('태어난 해를 고르면 나에게 맞는 네 방향을 표시한다', () => {
    const plate = directionPlateOf({ ...EMPTY_HOUSE_FORM, person: { year: 1984, sex: 'male' } });
    expect(plate.filter((cell) => cell?.fitsPerson)).toHaveLength(4);
    expect(cellOf(plate, 'northwest')?.fitsPerson).toBe(true);
  });
});
