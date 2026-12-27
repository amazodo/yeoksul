import { GUNGHAP_CARDS } from './generated/gunghap-cards';
import type { RuleCard } from './schema/rule-card';

/**
 * 궁합 카드 진입점 '@yeoksul/knowledge/gunghap' (T10.3).
 * 조건이 두 사람 사이의 사실(pair.*)이라 개인 풀이 카드('@yeoksul/knowledge/rules')와 섞지 않는다.
 * 개인 결과 화면과 AI 요청에 궁합 문장이 실리지 않게 하는 뜻도 있다
 */
export { GUNGHAP_CARDS };

/** 모든 궁합 카드 (쓴 순서) */
export function listGunghapCards(): readonly RuleCard[] {
  return GUNGHAP_CARDS.flatMap((document) => document.cards);
}
