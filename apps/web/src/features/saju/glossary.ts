import { KNOWLEDGE, type Citation, type GlossaryEntry } from '@yeoksul/knowledge';

/** 지식 데이터 용어집 전체 (ID → 항목) */
const ENTRIES = new Map(
  KNOWLEDGE.glossaries.flatMap((document) => document.entries).map((entry) => [entry.id, entry]),
);

/** 용어집 항목. 없는 ID면 프로그래밍 오류다 */
export function glossaryEntry(id: string): GlossaryEntry {
  const entry = ENTRIES.get(id);
  if (entry === undefined) throw new Error(`용어집에 없는 항목입니다: ${id}`);
  return entry;
}

/** 출처 표기 'SJ-P36 p.26~27' (위치가 없으면 ID만) */
export function citationLabel(citation: Citation): string {
  const locator = 'locator' in citation ? citation.locator : undefined;
  return locator === undefined ? citation.id : `${citation.id} ${locator}`;
}
