import { QIMEN_TABLES } from './generated/qimen-tables';
import type { QimenTableId, TableRowTypes } from './schema/table-rows';

/**
 * 방향 고르기 진입점 '@yeoksul/knowledge/qimen' (T19.1): 기문둔갑의 국수, 문, 별, 신과 할 일의 표.
 * 방향 고르기 화면에서만 쓰므로 기본 진입점과 나눠 입력 화면 첫 JS에 싣지 않는다
 */
export { QIMEN_TABLES };

/** 방향 고르기 표의 행 */
export function getQimenRows<K extends QimenTableId>(id: K): readonly TableRowTypes[K][] {
  const table = QIMEN_TABLES.find((item) => item.id === id);
  if (table === undefined) throw new Error(`방향 고르기 표를 찾을 수 없습니다: ${id}`);
  return table.rows as TableRowTypes[K][];
}
