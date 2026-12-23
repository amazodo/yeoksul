import { KNOWLEDGE_CORE } from './generated/knowledge';
import { DEFAULT_VARIANT } from './schema/constants';
import type { CoreTableId, TableRowTypes } from './schema/table-rows';

/**
 * 테이블 행을 타입이 붙은 형태로 돌려준다.
 * 생성 파일의 행은 빌드 단계(pnpm knowledge:generate)에서 같은 행 스키마로 검증을 통과한 값이므로
 * 실행 시점에 다시 검증하지 않고 타입만 붙인다. 판단 표(JUDGMENT_TABLE_IDS)는 '@yeoksul/knowledge/judgments'에서 읽는다.
 */
export function getTableRows<K extends CoreTableId>(
  id: K,
  variant: string = DEFAULT_VARIANT,
): readonly TableRowTypes[K][] {
  const table = KNOWLEDGE_CORE.tables.find((item) => item.id === id && item.variant === variant);
  if (table === undefined) {
    throw new Error(`지식 테이블을 찾을 수 없습니다: ${id}@${variant}`);
  }
  return table.rows as TableRowTypes[K][];
}
