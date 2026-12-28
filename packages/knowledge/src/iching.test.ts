import { describe, expect, it } from 'vitest';

import { checkRuleCardExpressions, EXPRESSION_RULES } from './expression';
import { getIchingRows, listIchingCards } from './iching';
import { listRuleCards } from './rules';

const CARDS = listIchingCards();
/** 괘 풀이 카드 */
const HEXAGRAM_CARDS = CARDS.filter((card) => card.then.tags.includes('hexagram'));
/** 고전 인용의 최대 글자 수 */
const MAX_QUOTE_LENGTH = 15;

describe('주역 점 카드 (T12.3)', () => {
  it('76장: 괘 64, 변하는 자리 6, 읽는 법 6', () => {
    const count = (tag: string) => CARDS.filter((card) => card.then.tags.includes(tag)).length;
    expect([count('hexagram'), count('line'), count('method'), CARDS.length]).toEqual([
      64, 6, 6, 76,
    ]);
  });

  it('개인 풀이 카드와 섞이지 않고, 모든 카드에 근거와 쉬운 문장이 있으며 금지 표현이 없다', () => {
    const personal = new Set(listRuleCards().map((card) => card.id));
    for (const card of CARDS) {
      expect(personal.has(card.id), card.id).toBe(false);
      expect(card.sources.length, card.id).toBeGreaterThan(0);
      expect(card.confidence, card.id).toBe('low');
      expect(card.then.easy, card.id).toBeDefined();
    }
    expect(CARDS.flatMap((card) => checkRuleCardExpressions(card, EXPRESSION_RULES))).toEqual([]);
  });

  it('괘 카드의 차례와 이름이 64괘 표와 같고, 해 볼 일이 모두 있으며 되풀이되는 문장이 없다', () => {
    const rows = getIchingRows('hexagrams');
    expect(HEXAGRAM_CARDS.map((card) => card.title)).toEqual(
      rows.map((row) => `${row.korean}(${row.hanja}) — ${row.meaning}`),
    );
    const texts = HEXAGRAM_CARDS.flatMap((card) => [card.then.easy, card.then.remedy]);
    expect(texts).not.toContain(undefined);
    expect(new Set(texts).size).toBe(texts.length);
  });

  it('원문 인용은 15자까지이고, 길흉을 점수로 말하지 않는다', () => {
    for (const card of CARDS) {
      for (const [, quote = ''] of card.then.statement.matchAll(/「([^」]+)」/g)) {
        expect(quote.length, `${card.id} ${quote}`).toBeLessThanOrEqual(MAX_QUOTE_LENGTH);
      }
      expect(`${card.then.easy ?? ''}${card.then.remedy ?? ''}`, card.id).not.toMatch(
        /\d+점|대길|대흉|흉한|불길/,
      );
    }
  });
});
