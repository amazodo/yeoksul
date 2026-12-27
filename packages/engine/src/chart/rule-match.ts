import type { Condition, RuleCard, RuleFacts } from '@yeoksul/knowledge';

/** 사실 비교 조건 하나 */
type FactCondition = Extract<Condition, { fact: string }>;

/** 조건과 견줄 사실 값 묶음: 원국·운 사실(RuleFacts)이나 궁합 사실(GunghapFacts, T10.3) */
export type FactValues = Readonly<Record<string, string | number | boolean>>;

/** 사실 값 하나와 조건 값을 비교한다 (값 종류는 knowledge:check가 미리 확인한다) */
function compareFact(condition: FactCondition, facts: FactValues): boolean {
  if (!Object.hasOwn(facts, condition.fact)) {
    throw new Error(`등록되지 않은 사실입니다: ${condition.fact}`);
  }
  const actual = facts[condition.fact];
  const { op, value } = condition;
  switch (op) {
    case 'eq':
      return actual === value;
    case 'neq':
      return actual !== value;
    case 'in':
      return Array.isArray(value) && typeof actual === 'string' && value.includes(actual);
    case 'gte':
      return typeof actual === 'number' && typeof value === 'number' && actual >= value;
    case 'lte':
      return typeof actual === 'number' && typeof value === 'number' && actual <= value;
  }
}

/** 조건 나무가 사실 값에서 성립하는지 (all·any·not 묶음과 사실 비교) */
export function conditionHolds(condition: Condition, facts: FactValues): boolean {
  if ('all' in condition) return condition.all.every((child) => conditionHolds(child, facts));
  if ('any' in condition) return condition.any.some((child) => conditionHolds(child, facts));
  if ('not' in condition) return !conditionHolds(condition.not, facts);
  return compareFact(condition, facts);
}

/**
 * 조건이 성립하는 규칙 카드만 고른다 (T2.8, PRD 7.1). 카드 순서는 그대로 둔다.
 * 카드는 '@yeoksul/knowledge/rules'에서 받아 넘긴다 (엔진은 카드 문장을 싣지 않는다).
 */
export function matchRuleCards(cards: readonly RuleCard[], facts: RuleFacts): RuleCard[] {
  return cards.filter((card) => conditionHolds(card.when, facts));
}
