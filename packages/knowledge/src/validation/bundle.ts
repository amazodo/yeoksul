import type { KnowledgeBundle, KnowledgeDocument } from '../schema/document';
import { toTableRef } from '../schema/table';
import { compareText } from './issues';

/** id 기준 정렬 (같은 입력이면 항상 같은 순서) */
function byId<T extends { id: string }>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => compareText(a.id, b.id));
}

/** 문서 목록을 종류별로 나누고 정렬해 지식 묶음을 만든다 */
export function buildBundle(documents: readonly KnowledgeDocument[]): KnowledgeBundle {
  const bundle: KnowledgeBundle = { glossaries: [], tables: [], ruleCards: [], schoolProfiles: [] };
  for (const document of documents) {
    switch (document.kind) {
      case 'glossary':
        bundle.glossaries.push(document);
        break;
      case 'table':
        bundle.tables.push(document);
        break;
      case 'ruleCards':
        bundle.ruleCards.push(document);
        break;
      case 'schoolProfile':
        bundle.schoolProfiles.push(document);
        break;
    }
  }
  return {
    glossaries: byId(bundle.glossaries),
    tables: [...bundle.tables].sort((a, b) => compareText(toTableRef(a), toTableRef(b))),
    ruleCards: byId(bundle.ruleCards),
    schoolProfiles: byId(bundle.schoolProfiles),
  };
}
