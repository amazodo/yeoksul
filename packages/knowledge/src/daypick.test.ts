import { describe, expect, it } from 'vitest';

import { getDaypickRows, listDaypickCards } from './daypick';
import { checkRuleCardExpressions, EXPRESSION_RULES } from './expression';
import { listRuleCards } from './rules';
import { DAY_OFFICERS, DAY_STARS } from './schema/daypick-facts';

const CARDS = listDaypickCards();
/** 원문 인용의 최대 글자 수 */
const MAX_QUOTE_LENGTH = 15;

describe('날 고르기 카드 (T13.3)', () => {
  it('52장: 까닭 47, 갈래 4, 손 없는 날 1', () => {
    const count = (tag: string) => CARDS.filter((card) => card.then.tags.includes(tag)).length;
    expect([count('item'), count('group'), count('sonless'), CARDS.length]).toEqual([47, 4, 1, 52]);
  });

  it('개인 풀이 카드와 섞이지 않고, 모든 카드에 근거와 쉬운 문장이 있으며 금지 표현이 없다', () => {
    const personal = new Set(listRuleCards().map((card) => card.id));
    for (const card of CARDS) {
      expect(personal.has(card.id), card.id).toBe(false);
      expect(card.sources.length, card.id).toBeGreaterThan(0);
      expect(card.then.easy, card.id).toBeDefined();
      expect(card.then.easy, card.id).not.toMatch(/[\u4e00-\u9fff]|\d+점|대길|대흉|흉한|불길/u);
    }
    expect(CARDS.flatMap((card) => checkRuleCardExpressions(card, EXPRESSION_RULES))).toEqual([]);
    expect(new Set(CARDS.map((card) => card.then.easy)).size).toBe(CARDS.length);
  });

  it('원문 인용은 15자까지다', () => {
    for (const card of CARDS) {
      const quotes = card.then.statement.match(/[\u4e00-\u9fff]+/gu) ?? [];
      for (const quote of quotes)
        expect(quote.length, card.id).toBeLessThanOrEqual(MAX_QUOTE_LENGTH);
    }
  });

  it('표의 차례가 사실 목록과 같고, 신살마다 조건이 있다', () => {
    expect(getDaypickRows('day-officers').map((row) => row.id)).toEqual([...DAY_OFFICERS]);
    const stars = getDaypickRows('day-stars');
    expect(stars.map((row) => row.id)).toEqual([...DAY_STARS]);
    for (const { id, stems, branches, ganji } of stars) {
      expect(
        [stems, branches, ganji].some((cells) => cells !== undefined),
        id,
      ).toBe(true);
    }
  });
});
