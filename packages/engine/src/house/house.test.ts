import { HOUSE_ITEMS, HOUSE_NOTES } from '@yeoksul/knowledge';
import { listHouseCards } from '@yeoksul/knowledge/house';
import { describe, expect, it } from 'vitest';

import { readHouseItem, readHouseNote } from './reading';

const CARDS = listHouseCards();

describe('집 살펴보기 문장', () => {
  it('점 여덟과 안내 둘이 카드와 한 장씩 맞는다', () => {
    const ids = [
      ...HOUSE_ITEMS.map((id) => readHouseItem(CARDS, id, 'easy').cardId),
      ...HOUSE_NOTES.map((id) => readHouseNote(CARDS, id, 'easy').cardId),
    ];
    expect(ids).toEqual(CARDS.map((card) => card.id));
  });

  it('쉬운 모드와 전문가 모드의 글이 다르고, 전문가 모드는 원문을 댄다', () => {
    const easy = readHouseItem(CARDS, 'gate-empty', 'easy');
    const expert = readHouseItem(CARDS, 'gate-empty', 'expert');
    expect(expert.text).toContain('「宅門大內小」');
    expect(easy.text).not.toContain('宅');
  });
});
