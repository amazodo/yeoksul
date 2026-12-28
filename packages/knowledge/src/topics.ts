import { TOPIC_TABLES } from './generated/topic-tables';
import type { TableRowTypes, TopicTableId } from './schema/table-rows';

/**
 * 재물·관계·건강 관리의 기본 풀이 진입점 '@yeoksul/knowledge/topics' (T17.5).
 * 사주 결과와 궁합 화면에서만 쓰므로 기본 진입점과 나눠 입력 화면 첫 JS에 싣지 않는다
 */
export { TOPIC_TABLES };

/** 기본 풀이 표의 행 */
export function getTopicRows<K extends TopicTableId>(id: K): readonly TableRowTypes[K][] {
  const table = TOPIC_TABLES.find((item) => item.id === id);
  if (table === undefined) throw new Error(`기본 풀이 표를 찾을 수 없습니다: ${id}`);
  return table.rows as TableRowTypes[K][];
}
