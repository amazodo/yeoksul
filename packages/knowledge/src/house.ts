import { HOUSE_CARDS } from './generated/house-cards';
import { HOUSE_TABLES } from './generated/house-tables';
import type { RuleCard } from './schema/rule-card';
import type { HouseTableId, TableRowTypes } from './schema/table-rows';

/**
 * 집 살펴보기 진입점 '@yeoksul/knowledge/house' (T15.1·T15.5): 공간마다의 카드와 여덟 방향·팔택 표.
 * 집 살펴보기 화면에서만 쓰므로 기본 진입점과 나눠 입력 화면 첫 JS에 싣지 않는다
 */
export { HOUSE_CARDS, HOUSE_TABLES };

/** 집 살펴보기 표의 행 */
export function getHouseRows<K extends HouseTableId>(id: K): readonly TableRowTypes[K][] {
  const table = HOUSE_TABLES.find((item) => item.id === id);
  if (table === undefined) throw new Error(`집 살펴보기 표를 찾을 수 없습니다: ${id}`);
  return table.rows as TableRowTypes[K][];
}

/** 모든 집 살펴보기 카드 (쓴 순서) */
export function listHouseCards(): readonly RuleCard[] {
  return HOUSE_CARDS.flatMap((document) => document.cards);
}
