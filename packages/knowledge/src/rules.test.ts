import { describe, expect, it } from 'vitest';

import { listRuleCards } from './rules';
import { REGULAR_GYEOKGUK } from './schema/chart-judgments';
import { FIVE_ELEMENTS } from './schema/constants';
import type { Condition, ConditionValue, RuleCard } from './schema/rule-card';

/** 조건 말단(사실·값)을 모두 모은다 */
function leavesOf(condition: Condition): { fact: string; op: string; value: ConditionValue }[] {
  if ('all' in condition) return condition.all.flatMap(leavesOf);
  if ('any' in condition) return condition.any.flatMap(leavesOf);
  if ('not' in condition) return leavesOf(condition.not);
  return [{ fact: condition.fact, op: condition.op, value: condition.value }];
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
  // 원국 카드만 센다 (올해 운 카드는 같은 주제 태그에 year 태그를 더해 T5.5 묶음에서 따로 본다)
  const cards = listRuleCards().filter((card) => !card.then.tags.includes('year'));
  const personality = cards.filter((card) => card.then.tags.includes('personality'));
  const career = cards.filter((card) => card.then.tags.includes('career'));

  it('성격 15장(일간 오행 5·「性情論」 4·십신 묶음 6), 적성·직업 9장 (T7.5: 비겁은 강약으로, 건록·양인은 격으로 나눔. T8.5 RV-049: 양인은 관살 유무로 나눔)', () => {
    expect(personality).toHaveLength(15);
    expect(career).toHaveLength(9);
    const dayMaster = personality.filter((card) => card.then.tags.includes('day-master'));
    expect(dayMaster.flatMap((card) => leavesOf(card.when).map((leaf) => leaf.value))).toEqual([
      ...FIVE_ELEMENTS,
    ]);
  });

  it('적성 카드는 정격 10개를 덮는다 (어느 사주든 적성 카드 하나. 양인격만 관살 유무로 겹치지 않게 둘)', () => {
    const covered = career.flatMap((card) =>
      leavesOf(card.when)
        .filter((leaf) => leaf.fact === 'chart.gyeokguk')
        .flatMap((leaf) => (Array.isArray(leaf.value) ? leaf.value : [leaf.value])),
    );
    expect([...new Set(covered)].sort()).toEqual([...REGULAR_GYEOKGUK].sort());
    expect(covered.filter((value) => value === 'yangin')).toHaveLength(2);
    const officerLeaves = career
      .filter((card) => card.id.startsWith('career-gyeokguk-yangin'))
      .map((card) =>
        leavesOf(card.when).find((leaf) => leaf.fact === 'chart.tenGodGroups.gwanseong'),
      );
    expect(officerLeaves.map((leaf) => `${String(leaf?.op)} ${String(leaf?.value)}`)).toEqual([
      'gte 1',
      'eq 0',
    ]);
  });

  it('격국(학파마다 갈리는 판단)에 기대는 카드는 원문 요약에 학파를 밝힌다. 쉬운 문장에는 갈리는 사주에만 조립할 때 붙인다 (FR-INT-07, T18.6)', () => {
    const schoolDependent = cards.filter((card) =>
      leavesOf(card.when).some((leaf) => leaf.fact === 'chart.gyeokguk'),
    );
    expect(schoolDependent).toHaveLength(career.length);
    for (const card of schoolDependent) {
      expect(card.then.statement, card.id).toContain('학파');
      expect(card.then.easy, card.id).not.toContain('사주를 보는 법');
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
  // 원국 카드만 센다 (올해 운 카드는 같은 주제 태그에 year 태그를 더해 T5.5 묶음에서 따로 본다)
  const cards = listRuleCards().filter((card) => !card.then.tags.includes('year'));
  const tagged = (tag: string) => cards.filter((card) => card.then.tags.includes(tag));
  const topicCards = [...tagged('wealth'), ...tagged('relationship'), ...tagged('health')];

  it('재물 10장, 관계 14장, 건강 관리 3장 (T7.5: 재물 빈 주제 보강, 관계는 일지 역할로 결론을 나눔. T8.4: 배우자 별 5장)', () => {
    expect(tagged('wealth')).toHaveLength(10);
    expect(tagged('relationship')).toHaveLength(14);
    expect(tagged('spouse-star')).toHaveLength(5);
    expect(tagged('health')).toHaveLength(3);
  });

  it('학파 프로파일에 따라 갈리는 사실(강약·일지 역할·격국)에 기대는 카드는 원문 요약에 밝힌다 (FR-INT-07)', () => {
    const schoolFacts = new Set([
      'chart.dayMaster.strength',
      'chart.dayBranch.role',
      'chart.spouseStar.role',
      'chart.gyeokguk',
    ]);
    const dependent = topicCards.filter((card) =>
      leavesOf(card.when).some((leaf) => schoolFacts.has(leaf.fact)),
    );
    // T7.5부터 비겁·글자 수만 보는 두 장을 빼면 모두 강약이나 일지 역할에 기댄다
    const independent = topicCards.filter((card) => !dependent.includes(card));
    expect(independent.map((card) => card.id)).toEqual(['wealth-rivals', 'health-element-crowded']);
    for (const card of dependent) expect(card.then.statement, card.id).toContain('학파');
  });

  it('관계 카드는 아내·남편이라 쓰지 않는다. 일지 카드는 배우자 자리로 쓰고, 배우자 별 카드는 이성 배우자 전제를 밝힌다 (T8.4)', () => {
    for (const card of tagged('relationship')) {
      const { easy, easyNext, remedy } = card.then;
      const texts = [easy ?? '', easyNext ?? '', remedy ?? ''];
      for (const text of texts) expect(text, card.id).not.toMatch(/아내|남편|부인/);
      const star =
        card.then.tags.includes('spouse-star') && card.id !== 'relationship-spouse-star-mixed';
      const told = star ? '이성 배우자를 전제로' : '배우자 자리';
      expect(easy, card.id).toContain(told);
      // 이어질 때는 바로 앞의 배우자 자리를 '이 자리'로 받기도 한다 (T20.3)
      expect(easyNext ?? told, card.id).toMatch(star ? told : /배우자 자리|이 자리/u);
    }
  });

  it('건강 관리 약점 카드의 보완 문장은 의료 전문가 상담을 안내한다', () => {
    for (const card of tagged('health').filter((item) => item.then.caution === true)) {
      expect(card.then.remedy, card.id).toContain('의료 전문가');
    }
  });

  it('원문을 확인한 자료만 sources에 둔다 (DV-D33 「夫妻」·「女命章」은 T8.4에 판본 글자를 확인)', () => {
    const verified = new Set(['DV-D31', 'DV-D33', 'DV-D34', 'DV-D35']);
    for (const card of topicCards) {
      for (const source of card.sources) expect(verified.has(source.id), card.id).toBe(true);
    }
  });
});

describe('올해 운 규칙 카드 (T5.5)', () => {
  const cards = listRuleCards().filter((card) => card.id.startsWith('year-'));
  const topicOf = (card: RuleCard) =>
    card.then.tags.find((tag) => ['career', 'wealth', 'relationship', 'health'].includes(tag));

  it('17장: 교운 1, 일 6(관성·식상·인성), 재물 3, 관계 5(일지 충은 T7.5에 일지 역할로 셋), 건강 관리 2. 모두 year 태그', () => {
    expect(cards.map((card) => card.then.tags.includes('year'))).toEqual(cards.map(() => true));
    expect(cards.map((card) => topicOf(card) ?? 'handover')).toEqual([
      ...['handover', 'career', 'career', 'career', 'career', 'career', 'career'],
      ...['wealth', 'wealth', 'wealth'],
      ...['relationship', 'relationship', 'relationship', 'relationship', 'relationship'],
      ...['health', 'health'],
    ]);
  });

  it('세운을 올해 운으로 볼 때(luck.year)만 맞는다: 조건 맨 위 all에 luck.year = true', () => {
    for (const card of cards) {
      const top = 'all' in card.when ? card.when.all : [];
      expect(top, card.id).toContainEqual({ fact: 'luck.year', op: 'eq', value: true });
    }
  });

  it('운 역할에 기대는 카드는 학파 차이를 밝히고, 역할 없는 카드는 억부 보류 사주에도 맞는다 (T4.9)', () => {
    const roleBased = cards.filter((card) =>
      leavesOf(card.when).some((leaf) => leaf.fact.endsWith('.role')),
    );
    expect(roleBased.map((card) => card.id)).toEqual([
      'year-career-officer-favorable',
      'year-career-officer-caution',
      'year-career-output-favorable',
      'year-career-output-caution',
      'year-career-seal-favorable',
      'year-career-seal-caution',
      'year-wealth-favorable',
      'year-wealth-caution',
      'year-wealth-rivals',
      'year-relationship-day-clash',
      'year-relationship-day-clash-unneeded',
      'year-relationship-day-clash-neutral',
      'year-relationship-peer-favorable',
    ]);
    for (const card of roleBased) expect(card.then.statement, card.id).toContain('학파');
  });

  it('건강 관리 약점 카드는 의료 전문가 상담을 안내하고, 관계 카드는 성별 낱말을 쓰지 않는다', () => {
    for (const card of cards.filter((item) => topicOf(item) === 'health' && item.then.caution)) {
      expect(card.then.remedy, card.id).toContain('의료 전문가');
    }
    for (const card of cards.filter((item) => topicOf(item) === 'relationship')) {
      const texts = [card.then.easy ?? '', card.then.remedy ?? ''].join(' ');
      expect(texts, card.id).not.toMatch(/아내|남편|부인/);
    }
  });

  it('원문을 확인한 자료만 sources에 둔다 (DV-D33 「疾病」 원주는 T8.5에 판본 글자를 확인)', () => {
    const verified = new Set(['DV-D31', 'DV-D33', 'DV-D34', 'DV-D35']);
    for (const card of cards) {
      for (const source of card.sources) expect(verified.has(source.id), card.id).toBe(true);
    }
  });
});
