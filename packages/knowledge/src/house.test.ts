import { describe, expect, it } from 'vitest';

import { checkSentence } from './expression';
import { getHouseRows, listHouseCards } from './house';
import {
  HOUSE_AREAS,
  HOUSE_DIRECTIONS,
  HOUSE_ITEMS,
  HOUSE_NOTES,
  HOUSE_STARS,
} from './schema/house-facts';

describe('집 살펴보기 카드', () => {
  const cards = listHouseCards();

  it('점과 참고 설명마다 한 장이고, 점마다 공간과 좋고 아쉬움이 하나씩 있다', () => {
    expect(cards.map((card) => card.id)).toEqual([
      ...HOUSE_ITEMS.map((id) => `house-${id}`),
      ...HOUSE_NOTES.map((id) => `house-note-${id}`),
    ]);
    for (const { id, then } of cards.filter((card) => card.then.tags.includes('item'))) {
      expect(
        HOUSE_AREAS.filter((area) => then.tags.includes(area)),
        id,
      ).toHaveLength(1);
      expect(
        ['good', 'care'].filter((level) => then.tags.includes(level)),
        id,
      ).toHaveLength(1);
      // 아쉬운 점에는 반드시 해 볼 일이 있다
      if (then.tags.includes('care')) expect(then.remedy, id).toBeTruthy();
    }
  });

  it('화면의 분석에는 책 이름과 한자를 적지 않는다 (참고에만 적는다)', () => {
    const items = cards.filter((card) => card.then.tags.includes('item'));
    for (const { id, title, then } of items) {
      const text = [title, then.easy, then.remedy ?? ''].join(' ');
      expect(text, id).not.toMatch(/[\u4e00-\u9fff]|『|「|원문|근거/u);
      expect(text, id).not.toMatch(/가난해|부자가|망하|죽/u);
    }
  });
});

describe('방향과 팔택 표', () => {
  const directions = getHouseRows('house-directions');
  const stars = getHouseRows('house-stars');

  it('여덟 방향과 여덟 짝이 차례대로 있고, 괘와 짝의 줄이 모두 다르다', () => {
    expect(directions.map((row) => row.id)).toEqual([...HOUSE_DIRECTIONS]);
    expect(stars.map((row) => row.id)).toEqual([...HOUSE_STARS]);
    expect(new Set(directions.map((row) => row.lines.join(''))).size).toBe(directions.length);
    expect(new Set(stars.map((row) => row.flips.join(''))).size).toBe(stars.length);
    expect(directions.filter((row) => row.group === 'east').map((row) => row.korean)).toEqual([
      '북',
      '동',
      '남동',
      '남',
    ]);
  });

  it('문장에 금지 표현과 한자가 없다', () => {
    const sentences = [
      ...directions.flatMap((row) => [row.facing, row.facingTip, row.head, row.person]),
      ...stars.flatMap((row) => [
        row.bedroom,
        row.bedroomTip ?? '',
        row.kitchen,
        row.kitchenTip ?? '',
        row.person,
      ]),
    ].filter((text) => text !== '');
    for (const sentence of sentences) {
      expect(checkSentence(sentence), sentence).toEqual([]);
      expect(sentence).not.toMatch(/[\u4e00-\u9fff]/u);
    }
  });
});
