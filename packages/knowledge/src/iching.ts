import { ICHING_CARDS } from './generated/iching-cards';
import { ICHING_TABLES } from './generated/iching-tables';
import type { RuleCard } from './schema/rule-card';
import type { IchingTableId, TableRowTypes } from './schema/table-rows';

/**
 * 주역 점 진입점 '@yeoksul/knowledge/iching' (T12.1·T12.3): 팔괘·64괘 표와 풀이 카드.
 * 주역 점 화면에서만 쓰므로 기본 진입점과 나눠 입력 화면 첫 JS에 싣지 않는다
 */
export { ICHING_CARDS, ICHING_TABLES };

/** 주역 표의 행 */
export function getIchingRows<K extends IchingTableId>(id: K): readonly TableRowTypes[K][] {
  const table = ICHING_TABLES.find((item) => item.id === id);
  if (table === undefined) throw new Error(`주역 표를 찾을 수 없습니다: ${id}`);
  return table.rows as TableRowTypes[K][];
}

/** 모든 주역 카드 (쓴 순서) */
export function listIchingCards(): readonly RuleCard[] {
  return ICHING_CARDS.flatMap((document) => document.cards);
}
