import { DAYPICK_CARDS } from './generated/daypick-cards';
import { DAYPICK_TABLES } from './generated/daypick-tables';
import type { RuleCard } from './schema/rule-card';
import type { DaypickTableId, TableRowTypes } from './schema/table-rows';

/**
 * 날 고르기 진입점 '@yeoksul/knowledge/daypick' (T13.1·T13.3): 건제·날의 신살·할 일 표와 풀이 카드.
 * 날 고르기 화면에서만 쓰므로 기본 진입점과 나눠 입력 화면 첫 JS에 싣지 않는다
 */
export { DAYPICK_CARDS, DAYPICK_TABLES };

/** 날 고르기 표의 행 */
export function getDaypickRows<K extends DaypickTableId>(id: K): readonly TableRowTypes[K][] {
  const table = DAYPICK_TABLES.find((item) => item.id === id);
  if (table === undefined) throw new Error(`날 고르기 표를 찾을 수 없습니다: ${id}`);
  return table.rows as TableRowTypes[K][];
}

/** 모든 날 고르기 카드 (쓴 순서) */
export function listDaypickCards(): readonly RuleCard[] {
  return DAYPICK_CARDS.flatMap((document) => document.cards);
}
