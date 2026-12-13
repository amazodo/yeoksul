import { SOURCE_ID_BODY } from '../schema/common';

/** resource/*.md 표의 첫 칸에 자료 ID가 있는 행: '| SJ-P18 | ...' */
const RESOURCE_ROW_PATTERN = new RegExp(`^\\| (${SOURCE_ID_BODY}) \\|`, 'gm');

/**
 * 자료 목록 마크다운에서 정의된 자료 ID를 모두 뽑는다.
 * 표의 첫 칸에 있는 ID만 '정의'로 보고, 본문에서 언급만 한 ID는 제외한다.
 */
export function extractSourceIds(markdownTexts: readonly string[]): Set<string> {
  const ids = new Set<string>();
  for (const text of markdownTexts) {
    for (const match of text.matchAll(RESOURCE_ROW_PATTERN)) {
      const id = match[1];
      if (id !== undefined) ids.add(id);
    }
  }
  return ids;
}
