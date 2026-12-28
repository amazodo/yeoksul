import { LUCK_TABLES } from './generated/luck-tables';
import type { LuckTableId, TableRowTypes } from './schema/table-rows';

/**
 * 오늘의 운·이번 달의 운 진입점 '@yeoksul/knowledge/luck' (T17.2): 하루와 한 달을 풀어 쓴 표.
 * 사주 결과 화면에서만 쓰므로 기본 진입점과 나눠 입력 화면 첫 JS에 싣지 않는다
 */
export { LUCK_TABLES };

/** 오늘의 운·이번 달의 운 표의 행 */
export function getLuckRows<K extends LuckTableId>(id: K): readonly TableRowTypes[K][] {
  const table = LUCK_TABLES.find((item) => item.id === id);
  if (table === undefined) throw new Error(`운 표를 찾을 수 없습니다: ${id}`);
  return table.rows as TableRowTypes[K][];
}
