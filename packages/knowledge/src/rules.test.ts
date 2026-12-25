import { describe, expect, it } from 'vitest';

import { listRuleCards } from './rules';
import { REGULAR_GYEOKGUK } from './schema/chart-judgments';
import { FIVE_ELEMENTS } from './schema/constants';
import type { Condition, ConditionValue } from './schema/rule-card';

/** 조건 말단(사실·값)을 모두 모은다 */
function leavesOf(condition: Condition): { fact: string; value: ConditionValue }[] {
  if ('all' in condition) return condition.all.flatMap(leavesOf);
  if ('any' in condition) return condition.any.flatMap(leavesOf);
  if ('not' in condition) return leavesOf(condition.not);
  return [{ fact: condition.fact, value: condition.value }];
}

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

describe('성격·적성·직업 규칙 카드 (T5.3)', () => {
  const cards = listRuleCards();
  const personality = cards.filter((card) => card.then.tags.includes('personality'));
  const career = cards.filter((card) => card.then.tags.includes('career'));

  it('성격 14장(일간 오행 5·「性情論」 4·십신 묶음 5), 적성·직업 7장', () => {
    expect(personality).toHaveLength(14);
    expect(career).toHaveLength(7);
    const dayMaster = personality.filter((card) => card.then.tags.includes('day-master'));
    expect(dayMaster.flatMap((card) => leavesOf(card.when).map((leaf) => leaf.value))).toEqual([
      ...FIVE_ELEMENTS,
    ]);
  });

  it('적성 카드는 정격 10개를 한 번씩 덮는다 (어느 사주든 적성 카드 하나)', () => {
    const covered = career.flatMap((card) =>
      leavesOf(card.when)
        .filter((leaf) => leaf.fact === 'chart.gyeokguk')
        .flatMap((leaf) => (Array.isArray(leaf.value) ? leaf.value : [leaf.value])),
    );
    expect([...covered].sort()).toEqual([...REGULAR_GYEOKGUK].sort());
  });

  it('격국(학파마다 갈리는 판단)에 기대는 카드는 원문 요약과 쉬운 문장에 학파 차이를 밝힌다 (FR-INT-07)', () => {
    const schoolDependent = cards.filter((card) =>
      leavesOf(card.when).some((leaf) => leaf.fact === 'chart.gyeokguk'),
    );
    expect(schoolDependent).toHaveLength(career.length);
    for (const card of schoolDependent) {
      expect(card.then.statement, card.id).toContain('학파');
      expect(card.then.easy, card.id).toContain('학파');
    }
  });

  it('원문을 확인한 자료만 sources에, 현대식 풀이는 references에 둔다', () => {
    const verified = new Set(['DV-D29', 'DV-D31', 'DV-D34', 'DV-D35']);
    for (const card of [...personality, ...career]) {
      expect(card.sources.length, card.id).toBeGreaterThan(0);
      for (const source of card.sources) expect(verified.has(source.id), card.id).toBe(true);
      for (const reference of card.references) expect(reference.id, card.id).toBe('SJ-B27');
    }
  });
});

describe('재물·관계·건강 관리 규칙 카드 (T5.4)', () => {
  const cards = listRuleCards();
  const tagged = (tag: string) => cards.filter((card) => card.then.tags.includes(tag));
  const topicCards = [...tagged('wealth'), ...tagged('relationship'), ...tagged('health')];

  it('재물 5장, 관계 4장, 건강 관리 3장', () => {
    expect(tagged('wealth')).toHaveLength(5);
    expect(tagged('relationship')).toHaveLength(4);
    expect(tagged('health')).toHaveLength(3);
  });

  it('학파 프로파일에 따라 갈리는 사실(강약·일지 역할·격국)에 기대는 카드는 원문 요약에 밝힌다 (FR-INT-07)', () => {
    const schoolFacts = new Set([
      'chart.dayMaster.strength',
      'chart.dayBranch.role',
      'chart.gyeokguk',
    ]);
    const dependent = topicCards.filter((card) =>
      leavesOf(card.when).some((leaf) => schoolFacts.has(leaf.fact)),
    );
    expect(dependent.map((card) => card.id)).toEqual([
      'wealth-strong-self',
      'wealth-output-flow',
      'wealth-heavy-weak-self',
      'relationship-spouse-palace-favorable',
    ]);
    for (const card of dependent) expect(card.then.statement, card.id).toContain('학파');
  });

  it('관계 카드는 성별을 가르지 않고 배우자 자리로 쓴다', () => {
    for (const card of tagged('relationship')) {
      const texts = [card.then.easy ?? '', card.then.remedy ?? ''];
      for (const text of texts) expect(text, card.id).not.toMatch(/아내|남편|부인/);
      expect(card.then.easy, card.id).toContain('배우자 자리');
    }
  });

  it('건강 관리 약점 카드의 보완 문장은 의료 전문가 상담을 안내한다', () => {
    for (const card of tagged('health').filter((item) => item.then.caution === true)) {
      expect(card.then.remedy, card.id).toContain('의료 전문가');
    }
  });

  it('원문을 확인한 자료만 sources에 둔다', () => {
    const verified = new Set(['DV-D31', 'DV-D34', 'DV-D35']);
    for (const card of topicCards) {
      for (const source of card.sources) expect(verified.has(source.id), card.id).toBe(true);
    }
  });
});
