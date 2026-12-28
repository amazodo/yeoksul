import { ZIWEI_CARDS } from './generated/ziwei-cards';
import { ZIWEI_TABLES } from './generated/ziwei-tables';
import type { RuleCard } from './schema/rule-card';
import type { ZiweiTableId, TableRowTypes } from './schema/table-rows';

/**
 * 자미두수 진입점 '@yeoksul/knowledge/ziwei' (T14.1·T14.3): 별·궁·연간·납음 표와 풀이 카드.
 * 자미두수 화면에서만 쓰므로 기본 진입점과 나눠 입력 화면 첫 JS에 싣지 않는다
 */
export { ZIWEI_CARDS, ZIWEI_TABLES };

/** 자미두수 표의 행 */
export function getZiweiRows<K extends ZiweiTableId>(id: K): readonly TableRowTypes[K][] {
  const table = ZIWEI_TABLES.find((item) => item.id === id);
  if (table === undefined) throw new Error(`자미두수 표를 찾을 수 없습니다: ${id}`);
  return table.rows as TableRowTypes[K][];
}

/** 모든 자미두수 카드 (쓴 순서) */
export function listZiweiCards(): readonly RuleCard[] {
  return ZIWEI_CARDS.flatMap((document) => document.cards);
}
