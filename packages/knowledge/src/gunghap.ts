import { GUNGHAP_CARDS } from './generated/gunghap-cards';
import { GUNGHAP_TABLES } from './generated/gunghap-tables';
import type { RuleCard } from './schema/rule-card';
import type { GunghapTableId, TableRowTypes } from './schema/table-rows';

/**
 * 궁합 카드와 한 줄 표의 진입점 '@yeoksul/knowledge/gunghap' (T10.3, T18.7).
 * 조건이 두 사람 사이의 사실(pair.*)이라 개인 풀이 카드('@yeoksul/knowledge/rules')와 섞지 않는다.
 * 개인 결과 화면과 AI 요청에 궁합 문장이 실리지 않게 하는 뜻도 있다
 */
export { GUNGHAP_CARDS, GUNGHAP_TABLES };

/** 모든 궁합 카드 (쓴 순서) */
export function listGunghapCards(): readonly RuleCard[] {
  return GUNGHAP_CARDS.flatMap((document) => document.cards);
}

/** 궁합의 한 줄 표의 행 */
export function getGunghapRows<K extends GunghapTableId>(id: K): readonly TableRowTypes[K][] {
  const table = GUNGHAP_TABLES.find((item) => item.id === id);
  if (table === undefined) throw new Error(`궁합 표를 찾을 수 없습니다: ${id}`);
  return table.rows as TableRowTypes[K][];
}
