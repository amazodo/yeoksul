import { NAMING_CARDS } from './generated/naming-cards';
import type { RuleCard } from './schema/rule-card';

/**
 * 이름 풀이 카드 진입점 '@yeoksul/knowledge/naming' (T11.3). 조건이 이름의 소리(name.*)라 개인 풀이와 섞지 않는다.
 */
export { NAMING_CARDS };

/** 모든 이름 카드 (쓴 순서) */
export function listNamingCards(): readonly RuleCard[] {
  return NAMING_CARDS.flatMap((document) => document.cards);
}
