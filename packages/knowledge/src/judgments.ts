import { KNOWLEDGE_JUDGMENTS } from './generated/judgments';
import type { Citation } from './schema/common';
import { DEFAULT_VARIANT } from './schema/constants';
import type { TableDocument } from './schema/table';
import type { JudgmentTableId, TableRowTypes } from './schema/table-rows';

/**
 * 판단 표 진입점 '@yeoksul/knowledge/judgments' (T3.9).
 * 억부·조후 용신, 취격·성패, 특수 구조 표(JUDGMENT_TABLE_IDS)는 결과 화면에서만 쓰므로
 * 기본 진입점과 나눠 입력 화면 첫 JS에 싣지 않는다 (용어집·규칙 카드와 같은 방식).
 * 생성 파일의 행은 빌드 단계에서 행 스키마 검증을 통과한 값이라 타입만 붙인다.
 */

/** 판단 표 문서 하나 (없으면 예외) */
function judgmentTable(id: JudgmentTableId, variant: string): TableDocument {
  const table = KNOWLEDGE_JUDGMENTS.find((item) => item.id === id && item.variant === variant);
  if (table === undefined) {
    throw new Error(`판단 표를 찾을 수 없습니다: ${id}@${variant}`);
  }
  return table;
}

/** 판단 표의 행 */
export function getJudgmentRows<K extends JudgmentTableId>(
  id: K,
  variant: string = DEFAULT_VARIANT,
): readonly TableRowTypes[K][] {
  return judgmentTable(id, variant).rows as TableRowTypes[K][];
}

/** 판단 표 전체에 붙은 출처. 행에 출처가 없으면 행이 이것을 물려받는다 (T3.11 판단별 근거) */
export function getJudgmentSources(
  id: JudgmentTableId,
  variant: string = DEFAULT_VARIANT,
): readonly Citation[] {
  return judgmentTable(id, variant).sources;
}
