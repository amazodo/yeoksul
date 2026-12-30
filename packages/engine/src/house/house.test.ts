/**
 * 집 살펴보기 (T15.2·T15.5): 카드 고르기, 팔택의 여덟 가지 짝, 본명괘, 종합 풀이와 점수.
 */
import {
  HOUSE_DIRECTIONS,
  HOUSE_ITEMS,
  HOUSE_NOTES,
  HOUSE_STARS,
  type HouseDirection,
} from '@yeoksul/knowledge';
import { getHouseRows, listHouseCards } from '@yeoksul/knowledge/house';
import { describe, expect, it } from 'vitest';

import { houseFindingsOf, houseScoreOf, type HouseAnswersInput } from './assess';
import { birthGuaOf, houseStarOf, oppositeDirection, type HouseTables } from './directions';
import { readHouseItem, readHouseNote } from './reading';

const CARDS = listHouseCards();
const TABLES: HouseTables = {
  directions: getHouseRows('house-directions'),
  stars: getHouseRows('house-stars'),
  mountains: getHouseRows('house-mountains'),
  kinds: getHouseRows('house-kinds'),
  sides: getHouseRows('house-sides'),
  times: getHouseRows('house-star-times'),
  shapes: getHouseRows('house-star-shapes'),
  yearStars: getHouseRows('house-year-stars'),
};
const SOURCES = { tables: TABLES, cards: CARDS };
const EMPTY: HouseAnswersInput = {
  places: {},
  items: [],
  person: null,
  from: null,
  building: null,
};

/** 자료(DV-D74)의 여덟 괘 표: 생기·천의·연년·복위·화해·육살·오귀·절명의 방향 */
const SOURCE_STARS: Readonly<Record<HouseDirection, string>> = {
  south: '동 남동 북 남 북동 남서 서 북서',
  north: '남동 동 남 북 서 북서 북동 남서',
  east: '남 북 남동 동 남서 북동 북서 서',
  southeast: '북 남 동 남동 북서 서 남서 북동',
  northwest: '서 북동 남서 북서 남동 북 동 남',
  southwest: '북동 서 북서 남서 동 남 남동 북',
  west: '북서 남서 북동 서 북 남동 남 동',
  northeast: '남서 북서 서 북동 남 동 북 남동',
};

describe('카드', () => {
  it('공간의 점과 참고 설명이 카드와 한 장씩 맞는다', () => {
    const ids = [
      ...HOUSE_ITEMS.map((id) => readHouseItem(CARDS, id).cardId),
      ...HOUSE_NOTES.map((id) => readHouseNote(CARDS, id).cardId),
    ];
    expect(ids).toEqual(CARDS.map((card) => card.id));
  });
});

describe('팔택', () => {
  it('여덟 괘에서 본 여덟 방향이 자료의 표 64칸과 모두 같다', () => {
    for (const from of HOUSE_DIRECTIONS) {
      const found = HOUSE_STARS.map((star) => {
        const to = HOUSE_DIRECTIONS.find((id) => houseStarOf(from, id, TABLES).id === star);
        return TABLES.directions.find((row) => row.id === to)?.korean;
      });
      expect(found.join(' '), from).toBe(SOURCE_STARS[from]);
    }
  });

  it('좋은 네 짝은 같은 무리, 나머지 네 짝은 다른 무리다', () => {
    const groupOf = new Map(TABLES.directions.map((row) => [row.id, row.group]));
    for (const from of HOUSE_DIRECTIONS) {
      for (const to of HOUSE_DIRECTIONS) {
        const isGood = houseStarOf(from, to, TABLES).score >= 70;
        expect(isGood).toBe(groupOf.get(from) === groupOf.get(to));
      }
    }
  });

  it('마주 보는 방향', () => {
    expect(HOUSE_DIRECTIONS.map((id) => oppositeDirection(id, HOUSE_DIRECTIONS))).toEqual([
      'south',
      'southwest',
      'west',
      'northwest',
      'north',
      'northeast',
      'east',
      'southeast',
    ]);
  });
});

describe('본명괘', () => {
  it.each([
    [1984, 'male', 'west'],
    [1984, 'female', 'northeast'],
    [1990, 'male', 'north'],
    [1990, 'female', 'northeast'],
    [1995, 'male', 'southwest'],
    [1995, 'female', 'north'],
    [2000, 'male', 'south'],
    [2000, 'female', 'northwest'],
  ] as const)('%d년 %s → %s', (year, sex, direction) => {
    expect(birthGuaOf(year, sex)).toBe(direction);
  });

  it('아홉 해마다 되풀이되고, 남자는 거꾸로 여자는 바로 돈다', () => {
    for (let year = 1908; year <= 2050; year += 1) {
      for (const sex of ['male', 'female'] as const) {
        expect(birthGuaOf(year + 9, sex)).toBe(birthGuaOf(year, sex));
      }
    }
  });
});

describe('종합 풀이', () => {
  it('답이 없으면 풀이와 점수가 없고, 셋부터 점수를 낸다', () => {
    expect(houseFindingsOf(EMPTY, SOURCES)).toEqual([]);
    expect(houseScoreOf([])).toBeNull();
    const two = houseFindingsOf({ ...EMPTY, items: ['view-wall', 'entry-clear'] }, SOURCES);
    expect([two.length, houseScoreOf(two)]).toEqual([2, null]);
    const three = houseFindingsOf(
      { ...EMPTY, items: ['view-wall', 'entry-clear', 'head-window'] },
      SOURCES,
    );
    expect(houseScoreOf(three)).toEqual({ score: 69, grade: 'even' });
  });

  it('남향에 문·안방·부엌이 동사택이면 방향 풀이가 모두 좋다', () => {
    const findings = houseFindingsOf(
      {
        ...EMPTY,
        places: { window: 'south', door: 'north', bedroom: 'southeast', kitchen: 'east' },
      },
      SOURCES,
    );
    expect(findings.map((item) => [item.id, item.title])).toEqual([
      ['facing', '남향이에요'],
      ['door-bedroom', '현관과 안방: 뻗어 나가는 힘'],
      ['door-kitchen', '현관과 부엌: 돌보고 회복하는 힘'],
      ['group', '세 자리가 한 무리예요'],
    ]);
    expect(houseScoreOf(findings)).toEqual({ score: 92, grade: 'great' });
  });

  it('사람을 넣으면 머리 방향은 나의 괘를 따르고, 집과 방의 맞음이 더해진다', () => {
    const places = { window: 'south', door: 'west', bedroom: 'west', head: 'north' } as const;
    const person = { year: 1984, sex: 'male' } as const;
    const findings = houseFindingsOf({ ...EMPTY, places, person }, SOURCES);
    expect(findings.map((item) => item.id)).toEqual([
      'facing',
      'door-bedroom',
      'head',
      'person-house',
      'person-door',
      'person-bedroom',
    ]);
    // 1984년 남자는 태괘(서): 북쪽은 화해, 서쪽은 복위. 남향 집은 북쪽을 등진 동사택이다
    expect(findings.find((item) => item.id === 'head')?.score).toBe(45);
    expect(findings.find((item) => item.id === 'person-house')?.title).toContain('다른 무리');
    expect(findings.find((item) => item.id === 'person-door')?.score).toBe(75);
  });
});
