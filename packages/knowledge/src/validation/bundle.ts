import type { KnowledgeBundle, KnowledgeDocument } from '../schema/document';
import { toTableRef } from '../schema/table';
import { compareText } from './issues';

type DocumentKind = KnowledgeDocument['kind'];
type DocumentOf<K extends DocumentKind> = Extract<KnowledgeDocument, { kind: K }>;

/** id 기준 정렬 (같은 입력이면 항상 같은 순서) */
function byId<T extends { id: string }>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => compareText(a.id, b.id));
}

/** 한 종류의 문서만 고른다 */
function ofKind<K extends DocumentKind>(
  documents: readonly KnowledgeDocument[],
  kind: K,
): DocumentOf<K>[] {
  return documents.filter((document): document is DocumentOf<K> => document.kind === kind);
}

/** 문서 목록을 종류별로 나누고 정렬해 지식 묶음을 만든다 */
export function buildBundle(documents: readonly KnowledgeDocument[]): KnowledgeBundle {
  const tables = ofKind(documents, 'table');
  return {
    glossaries: byId(ofKind(documents, 'glossary')),
    tables: tables.sort((a, b) => compareText(toTableRef(a), toTableRef(b))),
    ruleCards: byId(ofKind(documents, 'ruleCards')),
    schoolProfiles: byId(ofKind(documents, 'schoolProfile')),
    expressionPolicies: byId(ofKind(documents, 'expressionPolicy')),
  };
}
