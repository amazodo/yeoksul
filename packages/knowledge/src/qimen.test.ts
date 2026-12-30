import { describe, expect, it } from 'vitest';

import { checkSentence } from './expression';
import { getQimenRows } from './qimen';
import {
  QIMEN_DOORS,
  QIMEN_HOURS,
  QIMEN_PAIRS,
  QIMEN_PURPOSES,
  QIMEN_SPIRITS,
  QIMEN_STARS,
  QIMEN_WONDERS,
} from './schema/qimen-facts';

/** 한자와 분석에 쓰지 않는 말 */
const HIDDEN_WORDS = /[\u4e00-\u9fff]|기문|둔갑|팔문|구성|원문|근거|『|「/u;

describe('방향 고르기 표 (T19.1)', () => {
  const doors = getQimenRows('qimen-doors');
  const texts = [
    ...doors,
    ...getQimenRows('qimen-spirits'),
    ...getQimenRows('qimen-wonders'),
    ...getQimenRows('qimen-pairs'),
    ...getQimenRows('qimen-hours'),
    ...getQimenRows('qimen-purposes'),
  ].flatMap((row) => ('tip' in row ? [row.text, row.tip] : [row.text]));

  it('이름마다 한 줄씩 있다', () => {
    const idsOf = (rows: readonly { readonly id: string }[]): string[] => rows.map(({ id }) => id);
    expect(idsOf(getQimenRows('qimen-terms'))).toHaveLength(24);
    expect(idsOf(doors)).toEqual([...QIMEN_DOORS]);
    expect(idsOf(getQimenRows('qimen-stars'))).toEqual([...QIMEN_STARS]);
    expect(idsOf(getQimenRows('qimen-spirits'))).toEqual([...QIMEN_SPIRITS]);
    expect(idsOf(getQimenRows('qimen-wonders'))).toEqual([...QIMEN_WONDERS]);
    expect(idsOf(getQimenRows('qimen-pairs'))).toEqual([...QIMEN_PAIRS]);
    expect(idsOf(getQimenRows('qimen-hours'))).toEqual([...QIMEN_HOURS]);
    expect(idsOf(getQimenRows('qimen-purposes'))).toEqual([...QIMEN_PURPOSES]);
  });

  it('문은 여덟 자리, 별은 아홉 자리에 하나씩 놓인다', () => {
    expect(doors.map(({ palace }) => palace).sort()).toEqual([1, 2, 3, 4, 6, 7, 8, 9]);
    const seats = getQimenRows('qimen-stars').map(({ palace }) => palace);
    expect(seats).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(doors.filter(({ good }) => good).map(({ hanja }) => hanja)).toEqual([
      '休門',
      '生門',
      '開門',
    ]);
  });

  it('화면의 문장은 표현 규칙을 지키고 어려운 말과 겹친 문장이 없다', () => {
    for (const text of texts) {
      expect(checkSentence(text), text).toEqual([]);
      expect(text).not.toMatch(HIDDEN_WORDS);
    }
    expect(new Set(texts).size).toBe(texts.length);
  });
});
