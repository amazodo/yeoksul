import { describe, expect, it } from 'vitest';

import { listRuleCards } from './rules';

/** PRD 7.3 금지 표현 가운데 카드 문장에 들어가면 안 되는 낱말 (생명·관계 단정, 공포 조장, 과장) */
const BANNED_WORDS = ['단명', '사망', '이혼', '결혼 못', '부적', '굿', '반드시', '100%', '적중'];

describe('원국 구조 규칙 카드 (T2.8)', () => {
  const cards = listRuleCards().filter((card) => card.then.tags.includes('chart-structure'));

  it('오행 많음·없음 10장, 십신 묶음 많음 5장·없음 3장', () => {
    const count = (prefix: string) => cards.filter((card) => card.id.startsWith(prefix)).length;
    expect(cards).toHaveLength(18);
    expect(count('element-excess-')).toBe(5);
    expect(count('element-absent-')).toBe(5);
    expect(count('ten-god-group-excess-')).toBe(5);
    expect(count('ten-god-group-absent-')).toBe(3);
  });

  it('모든 카드가 학파 common, 출처 1개 이상, 쉬운 말 문장을 가진다', () => {
    for (const card of cards) {
      expect(card.school, card.id).toBe('common');
      expect(card.sources.length, card.id).toBeGreaterThan(0);
      expect(card.then.easy, card.id).toBeDefined();
    }
  });

  it('카드 문장에 금지 표현이 없다 (PRD 7.3)', () => {
    const texts = cards.flatMap((card) => [card.then.statement, card.then.easy ?? '']);
    for (const word of BANNED_WORDS) {
      expect(
        texts.filter((text) => text.includes(word)),
        word,
      ).toEqual([]);
    }
  });
});
