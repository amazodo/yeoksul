import { describe, expect, it } from 'vitest';

import { BRANCHES, STEMS } from './schema/constants';
import { ZIWEI_PALACES, ZIWEI_STARS } from './schema/ziwei-facts';
import { getZiweiRows, listZiweiCards } from './ziwei';

const MAJOR_COUNT = 14;

describe('자미두수 표', () => {
  it('궁과 별이 이름 목록의 차례와 같다', () => {
    expect(getZiweiRows('ziwei-palaces').map((row) => row.id)).toEqual(ZIWEI_PALACES);
    expect(getZiweiRows('ziwei-stars').map((row) => row.id)).toEqual(ZIWEI_STARS);
  });

  it('주성 열넷이 앞에 오고, 시와 달로 세는 별에만 시작 자리가 있다', () => {
    const stars = getZiweiRows('ziwei-stars');
    expect(stars.findIndex((star) => star.kind === 'minor')).toBe(MAJOR_COUNT);
    for (const star of stars) {
      const counted = star.base === 'hour' || star.base === 'month';
      expect(star.start !== undefined, star.id).toBe(counted);
      if (counted) expect(Math.abs(star.offset), star.id).toBe(1);
    }
  });

  it('연간 열마다 사화 넷이 서로 다른 별이다', () => {
    const rows = getZiweiRows('ziwei-year-stems');
    expect(rows.map((row) => row.stem)).toEqual(STEMS);
    for (const row of rows) expect(new Set(row.transforms).size).toBe(row.transforms.length);
  });

  it('밝기는 큰 별마다 열두 자리이고, 그늘진 말은 그늘진 자리가 있는 별에만 있다 (T14.6)', () => {
    const lights = getZiweiRows('ziwei-lights');
    expect(lights.map((row) => row.id)).toEqual(ZIWEI_STARS.slice(0, MAJOR_COUNT));
    for (const { id, grades, dim } of lights) {
      expect(/[불함]/u.test(grades), id).toBe(dim !== undefined);
    }
    expect(getZiweiRows('ziwei-limits').map((row) => row.palace)).toEqual(ZIWEI_PALACES);
    expect(getZiweiRows('ziwei-year-branches').map((row) => row.branch)).toEqual(BRANCHES);
  });

  it('납음 서른이 육십갑자를 차례로 둘씩 묶고, 이름 끝 글자가 오행과 같다', () => {
    const rows = getZiweiRows('nayin');
    const cycle = Array.from({ length: 60 }, (_, index) => {
      return `${STEMS[index % STEMS.length] ?? ''}${BRANCHES[index % BRANCHES.length] ?? ''}`;
    });
    expect(rows.flatMap((row) => [...row.pair])).toEqual(cycle);
    const elements = { wood: '木', fire: '火', earth: '土', metal: '金', water: '水' };
    for (const row of rows) expect(row.hanja.endsWith(elements[row.element]), row.hanja).toBe(true);
    // 오행마다 여섯 가지
    expect(rows.filter((row) => row.element === 'metal')).toHaveLength(6);
  });
});

describe('자미두수 카드', () => {
  it('별마다 한 장이고 이른 죽음·가난·정절 같은 말이 없다', () => {
    const cards = listZiweiCards();
    expect(cards.filter((card) => card.then.tags.includes('star'))).toHaveLength(
      ZIWEI_STARS.length,
    );
    for (const { id, then } of cards) {
      const text = [then.statement, then.easy, then.remedy ?? ''].join(' ');
      expect(text, id).not.toMatch(/죽|요절|단명|가난|천하|음란|장애|과부|첩/u);
    }
  });
});
