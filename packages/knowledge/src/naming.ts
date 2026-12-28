import { NAMING_CARDS } from './generated/naming-cards';
import { NAMING_TABLES } from './generated/naming-tables';
import type { RuleCard } from './schema/rule-card';
import type { NamingTableId, TableRowTypes } from './schema/table-rows';

/**
 * 이름 풀이 진입점 '@yeoksul/knowledge/naming' (T11.3, 표는 T11.5): 카드와 81수·글자의 뜻·이름 후보 표.
 * 이름 화면에서만 쓰므로 기본 진입점과 나눠 입력 화면 첫 JS에 싣지 않는다. 인명용 한자는 './name-hanja'에 따로 있다
 */
export { NAMING_CARDS, NAMING_TABLES };

/** 이름 풀이 표의 행 */
export function getNamingRows<K extends NamingTableId>(id: K): readonly TableRowTypes[K][] {
  const table = NAMING_TABLES.find((item) => item.id === id);
  if (table === undefined) throw new Error(`이름 풀이 표를 찾을 수 없습니다: ${id}`);
  return table.rows as TableRowTypes[K][];
}

/** 모든 이름 카드 (쓴 순서) */
export function listNamingCards(): readonly RuleCard[] {
  return NAMING_CARDS.flatMap((document) => document.cards);
}
