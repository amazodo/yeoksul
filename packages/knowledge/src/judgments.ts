import { KNOWLEDGE_JUDGMENTS } from './generated/judgments';
import { DEFAULT_VARIANT } from './schema/constants';
import type { JudgmentTableId, TableRowTypes } from './schema/table-rows';

/**
 * 판단 표 진입점 '@yeoksul/knowledge/judgments' (T3.9).
 * 억부·조후 용신, 취격·성패, 특수 구조 표(JUDGMENT_TABLE_IDS)는 결과 화면에서만 쓰므로
 * 기본 진입점과 나눠 입력 화면 첫 JS에 싣지 않는다 (용어집·규칙 카드와 같은 방식).
 * 생성 파일의 행은 빌드 단계에서 행 스키마 검증을 통과한 값이라 타입만 붙인다.
 */
export function getJudgmentRows<K extends JudgmentTableId>(
  id: K,
  variant: string = DEFAULT_VARIANT,
): readonly TableRowTypes[K][] {
  const table = KNOWLEDGE_JUDGMENTS.find((item) => item.id === id && item.variant === variant);
  if (table === undefined) {
    throw new Error(`판단 표를 찾을 수 없습니다: ${id}@${variant}`);
  }
  return table.rows as TableRowTypes[K][];
}
