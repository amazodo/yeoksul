import { describe, expect, it } from 'vitest';

import { checkRuleCardExpressions, EXPRESSION_RULES } from './expression';
import { listGunghapCards } from './gunghap';
import { listNamingCards } from './naming';
import { listRuleCards } from './rules';

const CARDS = listNamingCards();

describe('이름 풀이 카드 (T11.3)', () => {
  it('12장: 소리 사이 4, 필요한 기운 6, 보는 방식 2', () => {
    const count = (tag: string) => CARDS.filter((card) => card.then.tags.includes(tag)).length;
    expect([CARDS.length, count('flow'), count('needed-element'), count('method')]).toEqual([
      12, 4, 6, 2,
    ]);
  });

  it('개인 풀이·궁합 카드와 섞이지 않는다', () => {
    const others = new Set([...listRuleCards(), ...listGunghapCards()].map((card) => card.id));
    expect(CARDS.filter((card) => others.has(card.id))).toEqual([]);
  });

  it('모든 문장에 근거 자료 ID가 있고 확신은 낮음이며, 금지 표현이 없다', () => {
    for (const card of CARDS) {
      expect(card.sources.length, card.id).toBeGreaterThan(0);
      expect(card.confidence, card.id).toBe('low');
      expect(card.then.easy, card.id).toBeDefined();
    }
    expect(CARDS.flatMap((card) => checkRuleCardExpressions(card, EXPRESSION_RULES))).toEqual([]);
  });

  it('요즘 방식이면 그렇다고, 용신에 기대면 학파 차이가 있다고 밝힌다', () => {
    for (const card of CARDS.filter((item) => item.then.tags.includes('flow'))) {
      expect(card.then.statement, card.id).toContain('옛 글은 찾지 못했다');
    }
    for (const card of CARDS.filter((item) => item.then.tags.includes('needed-element'))) {
      expect(card.then.statement, card.id).toContain('학파');
    }
  });

  it('점수·개명 권유·겁주는 말이 없다 (FR-NM-05·06)', () => {
    const texts = CARDS.flatMap((card) => [card.then.easy ?? '', card.then.remedy ?? '']);
    for (const text of texts) {
      expect(text).not.toMatch(/점수|\d점|개명|바꾸세요|흉한|불길|나쁜 이름이에요/);
    }
  });
});
