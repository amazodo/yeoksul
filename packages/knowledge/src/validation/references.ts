import type { KnowledgeDocument } from '../schema/document';
import { COMMON_SCHOOL } from '../schema/rule-card';
import { toTableRef } from '../schema/table';
import type { ValidationIssue } from './issues';
import type { ParsedDocument } from './parse';

/** 중복 검사용 키와 그 위치 */
interface KeyedLocation {
  key: string;
  label: string;
  file: string;
  path: string;
}

/** 문서 자체의 키 (테이블은 id@variant) */
function documentKey(document: KnowledgeDocument): string {
  return document.kind === 'table'
    ? `table:${toTableRef(document)}`
    : `${document.kind}:${document.id}`;
}

/** 문서 안의 전역 ID(용어집 항목·규칙 카드)를 키로 모은다 */
function itemKeys(parsed: ParsedDocument): KeyedLocation[] {
  const { file, document } = parsed;
  if (document.kind === 'glossary') {
    return document.entries.map((entry, index) => ({
      key: `glossary-entry:${entry.id}`,
      label: `용어집 항목 '${entry.id}'`,
      file,
      path: `entries[${String(index)}].id`,
    }));
  }
  if (document.kind === 'ruleCards') {
    return document.cards.map((card, index) => ({
      key: `rule-card:${card.id}`,
      label: `규칙 카드 '${card.id}'`,
      file,
      path: `cards[${String(index)}].id`,
    }));
  }
  if (document.kind === 'expressionPolicy') {
    return document.rules.map((rule, index) => ({
      key: `expression-rule:${rule.id}`,
      label: `표현 규칙 '${rule.id}'`,
      file,
      path: `rules[${String(index)}].id`,
    }));
  }
  return [];
}

/** 문서 ID·항목 ID 중복을 찾는다. 처음 나온 위치는 두고, 두 번째부터 오류로 표시한다 */
export function checkDuplicates(parsedDocuments: readonly ParsedDocument[]): ValidationIssue[] {
  const locations: KeyedLocation[] = parsedDocuments.flatMap((parsed) => [
    {
      key: documentKey(parsed.document),
      label: `문서 '${documentKey(parsed.document)}'`,
      file: parsed.file,
      path: 'id',
    },
    ...itemKeys(parsed),
  ]);
  const firstSeen = new Map<string, KeyedLocation>();
  const issues: ValidationIssue[] = [];
  for (const location of locations) {
    const first = firstSeen.get(location.key);
    if (first === undefined) {
      firstSeen.set(location.key, location);
      continue;
    }
    const message = `${location.label}이(가) 중복됩니다 (처음 정의: ${first.file} ${first.path})`;
    issues.push({ file: location.file, path: location.path, code: 'DUPLICATE_ID', message });
  }
  return issues;
}

/** 문서 사이의 참조 대상 목록 */
interface ReferenceIndex {
  tableRefs: Set<string>;
  profileIds: Set<string>;
  glossaryEntryIds: Set<string>;
}

/** 참조 검사에 쓸 ID 목록을 만든다 */
function buildIndex(documents: readonly KnowledgeDocument[]): ReferenceIndex {
  const index: ReferenceIndex = {
    tableRefs: new Set(),
    profileIds: new Set(),
    glossaryEntryIds: new Set(),
  };
  for (const document of documents) {
    if (document.kind === 'table') index.tableRefs.add(toTableRef(document));
    if (document.kind === 'schoolProfile') index.profileIds.add(document.id);
    if (document.kind === 'glossary') {
      for (const entry of document.entries) index.glossaryEntryIds.add(entry.id);
    }
  }
  return index;
}

/** 학파 프로파일이 고른 테이블 변형(테이블 ID@변형)이 있는지 검사한다 */
function profileTableIssues(
  file: string,
  tableVariants: Readonly<Record<string, string>>,
  index: ReferenceIndex,
): ValidationIssue[] {
  return Object.entries(tableVariants)
    .map(([tableId, variant]) => ({ tableId, ref: `${tableId}@${variant}` }))
    .filter(({ ref }) => !index.tableRefs.has(ref))
    .map(({ tableId, ref }) => ({
      file,
      path: `tableVariants.${tableId}`,
      code: 'UNKNOWN_TABLE_REFERENCE',
      message: `없는 테이블을 참조합니다: '${ref}'`,
    }));
}

/** 용어집 항목의 관련 용어가 있는지 검사한다 */
function glossaryRelatedIssues(
  file: string,
  entries: readonly { related: string[] }[],
  index: ReferenceIndex,
): ValidationIssue[] {
  return entries.flatMap((entry, entryIndex) =>
    entry.related.flatMap((related, relatedIndex): ValidationIssue[] => {
      if (index.glossaryEntryIds.has(related)) return [];
      const path = `entries[${String(entryIndex)}].related[${String(relatedIndex)}]`;
      const message = `없는 용어를 참조합니다: '${related}'`;
      return [{ file, path, code: 'UNKNOWN_GLOSSARY_REFERENCE', message }];
    }),
  );
}

/** 규칙 카드의 학파가 'common'이거나 실제 프로파일인지 검사한다 */
function ruleCardSchoolIssues(
  file: string,
  cards: readonly { school: string }[],
  index: ReferenceIndex,
): ValidationIssue[] {
  return cards.flatMap((card, cardIndex): ValidationIssue[] => {
    if (card.school === COMMON_SCHOOL || index.profileIds.has(card.school)) return [];
    const path = `cards[${String(cardIndex)}].school`;
    const message = `없는 학파 프로파일입니다: '${card.school}' ('${COMMON_SCHOOL}' 또는 프로파일 ID)`;
    return [{ file, path, code: 'UNKNOWN_PROFILE_REFERENCE', message }];
  });
}

/** 문서 하나가 가리키는 대상이 실제로 있는지 검사한다 */
function checkDocumentReferences(parsed: ParsedDocument, index: ReferenceIndex): ValidationIssue[] {
  const { file, document } = parsed;
  switch (document.kind) {
    case 'schoolProfile':
      return profileTableIssues(file, document.tableVariants, index);
    case 'glossary':
      return glossaryRelatedIssues(file, document.entries, index);
    case 'ruleCards':
      return ruleCardSchoolIssues(file, document.cards, index);
    case 'table':
    case 'expressionPolicy':
      return [];
  }
}

/** 문서 사이의 참조(프로파일→테이블, 용어→용어, 규칙 카드→프로파일)를 검사한다 */
export function checkCrossReferences(
  parsedDocuments: readonly ParsedDocument[],
): ValidationIssue[] {
  const index = buildIndex(parsedDocuments.map((parsed) => parsed.document));
  return parsedDocuments.flatMap((parsed) => checkDocumentReferences(parsed, index));
}
