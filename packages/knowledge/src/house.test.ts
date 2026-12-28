import { describe, expect, it } from 'vitest';

import { listHouseCards } from './house';
import { HOUSE_ITEMS, HOUSE_NOTES } from './schema/house-facts';

describe('집 살펴보기 카드', () => {
  it('점과 안내마다 한 장이고, 빈 점에만 해 볼 일이 있다', () => {
    const cards = listHouseCards();
    expect(cards.map((card) => card.id)).toEqual([
      ...HOUSE_ITEMS.map((id) => `house-${id}`),
      ...HOUSE_NOTES.map((id) => `house-note-${id}`),
    ]);
    for (const { id, then } of cards) {
      expect(then.remedy !== undefined, id).toBe(then.tags.includes('empty'));
    }
  });

  it('재물이 늘거나 준다고 말하지 않고, 방향을 말하지 않는다', () => {
    for (const { id, then } of listHouseCards()) {
      const text = [then.statement, then.easy, then.remedy ?? ''].join(' ');
      expect(text, id).not.toMatch(/재물|부자|가난|부귀|동쪽|서쪽|남쪽|북쪽/u);
    }
  });
});
