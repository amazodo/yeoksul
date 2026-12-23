import { RULE_CARDS } from './generated/rule-cards';
import type { RuleCard } from './schema/rule-card';

/**
 * 규칙 카드 진입점 '@yeoksul/knowledge/rules' (T2.8).
 * 해석 문장이 들어 있어 기본 진입점과 나눠, 입력 화면 첫 JS에 실리지 않게 한다 (용어집과 같은 방식, T2.7)
 */
export { RULE_CARDS };

/** 모든 규칙 카드 (문서 ID 순서, 문서 안에서는 쓴 순서) */
export function listRuleCards(): readonly RuleCard[] {
  return RULE_CARDS.flatMap((document) => document.cards);
}
