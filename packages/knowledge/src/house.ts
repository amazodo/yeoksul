import { HOUSE_CARDS } from './generated/house-cards';
import type { RuleCard } from './schema/rule-card';

/**
 * 집 살펴보기 진입점 '@yeoksul/knowledge/house' (T15.1): 집의 빈 점과 찬 점 카드.
 * 집 살펴보기 화면에서만 쓰므로 기본 진입점과 나눠 입력 화면 첫 JS에 싣지 않는다
 */
export { HOUSE_CARDS };

/** 모든 집 살펴보기 카드 (쓴 순서) */
export function listHouseCards(): readonly RuleCard[] {
  return HOUSE_CARDS.flatMap((document) => document.cards);
}
