import type { Citation, GlossaryEntry } from '@yeoksul/knowledge';
import { GLOSSARIES } from '@yeoksul/knowledge/glossary';

/** 지식 데이터 용어집 전체 (ID → 항목). 결과 화면에서만 불러 입력 화면 첫 JS에 싣지 않는다 (T2.7) */
const ENTRIES = new Map(
  GLOSSARIES.flatMap((document) => document.entries).map((entry) => [entry.id, entry]),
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

/** 괄호로 단 출처와 원문, 검수 형편: (SJ-P07), (『명리약언』), ("有支而無干曰亡"), (자문 전 기본값) */
const CITATION_IN_BRACKETS = /\s*\([^()]*(?:[A-Z]{2}-[A-Z]\d+|[『「"“]|자문 전)[^()]*\)/gu;

/** 책이나 자료 ID를 들거나, 자료를 찾고 검수한 형편을 말하는 문장 */
const ABOUT_SOURCES =
  /[A-Z]{2}-[A-Z]\d+|[『「]|(?:산출표|문헌) 근거|자료로 확인하지 못해|사람 검수|자문 전/u;

/** 괄호로 단 출처와 원문을 뗀 글 */
export function withoutCitations(text: string): string {
  return text.replace(CITATION_IN_BRACKETS, '');
}

/**
 * 전문가 설명에서 출처와 원문, 책 이야기인 문장을 뺀 글 (T17.1).
 * 화면에 근거를 보이지 않을 때 쓴다. 남는 문장이 없으면 빈 글이다
 */
export function withoutSourceTalk(text: string): string {
  return withoutCitations(text)
    .split(/(?<=[.?!])\s+/u)
    .filter((sentence) => !ABOUT_SOURCES.test(sentence))
    .join(' ');
}
