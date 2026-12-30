import { describe, expect, it } from 'vitest';

import { checkSentence } from './expression';
import { getHouseRows, listHouseCards } from './house';
import {
  HOUSE_AREAS,
  HOUSE_DIRECTIONS,
  HOUSE_ITEMS,
  HOUSE_MOUNTAINS,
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

describe('집의 내력과 해의 별 표 (T15.4)', () => {
  const mountains = getHouseRows('house-mountains');

  it('24방위가 정북부터 차례대로 있고, 한 쪽에 지원·천원·인원이 하나씩 있다', () => {
    expect(mountains.map((row) => row.id)).toEqual([...HOUSE_MOUNTAINS]);
    for (const direction of HOUSE_DIRECTIONS) {
      const own = mountains.filter((row) => row.direction === direction);
      expect(own.map((row) => row.dragon).sort(), direction).toEqual(['earth', 'person', 'sky']);
      // 천원과 인원은 음양이 같고 지원은 반대다 (DV-D100 2.2.3)
      const signOf = (dragon: string) => own.find((row) => row.dragon === dragon)?.forward;
      expect(signOf('person'), direction).toBe(signOf('sky'));
      expect(signOf('earth'), direction).toBe(signOf('sky') === false);
    }
  });

  it('체괘의 별이 「靑囊奧語」의 열두 자리와 같다', () => {
    const verses = { 2: '坤壬乙', 7: '艮丙辛', 6: '巽辰亥', 1: '甲癸申' };
    for (const [star, names] of Object.entries(verses)) {
      for (const { id, substitute } of mountains.filter((row) => names.includes(row.id))) {
        expect(String(substitute), id).toBe(star);
      }
    }
  });

  it('문장에 금지 표현과 한자가 없고, 사람의 일을 정해 말하지 않는다', () => {
    const texts = [
      ...getHouseRows('house-kinds').flatMap((row) => [row.title, row.text]),
      ...getHouseRows('house-sides').flatMap((row) => [row.title, row.text, row.tip ?? '']),
      ...getHouseRows('house-star-times').flatMap((row) => [
        row.door,
        row.doorText,
        row.doorTip ?? '',
        row.bedroom,
        row.bedroomText,
        row.bedroomTip ?? '',
      ]),
      ...getHouseRows('house-star-shapes').flatMap((row) => [row.title, row.text, row.use]),
      ...getHouseRows('house-year-stars').map((row) => row.text ?? ''),
    ].filter((text) => text !== '');
    expect(new Set(texts).size).toBe(texts.length);
    for (const text of texts) {
      expect(checkSentence(text), text).toEqual([]);
      expect(text).not.toMatch(/[\u4e00-\u9fff]|가난해|부자가|망하|죽|병이/u);
    }
  });
});
