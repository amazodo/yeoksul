import { SOURCE_ID_PATTERN, type Citation } from '../schema/common';
import type { KnowledgeDocument } from '../schema/document';
import { rowProvenanceSchema, type TableDocument } from '../schema/table';
import { joinPath, type ValidationIssue } from './issues';
import type { ParsedDocument } from './parse';

/** 출처를 검사할 대상 하나 (문서·항목·행) */
interface ProvenanceTarget {
  path: string;
  sources: readonly Citation[];
  references: readonly Citation[];
  requireSources: boolean;
}

/** 목록형 항목(용어집 항목·규칙 카드)을 출처 검사 대상으로 바꾼다 */
function itemTargets(
  field: string,
  items: readonly { sources: Citation[]; references: Citation[] }[],
): ProvenanceTarget[] {
  return items.map((item, index) => ({
    path: `${field}[${String(index)}]`,
    sources: item.sources,
    references: item.references,
    requireSources: true,
  }));
}

/** 테이블은 행마다 출처를 쓰거나, 테이블 출처를 모든 행이 물려받는다 */
function tableTargets(table: TableDocument): ProvenanceTarget[] {
  const tableLevel = { path: '', sources: table.sources, references: table.references };
  const rows = table.rows.map((row, index) => {
    const parsed = rowProvenanceSchema.safeParse(row);
    const rowProvenance = parsed.success ? parsed.data : {};
    return {
      path: `rows[${String(index)}]`,
      sources: rowProvenance.sources ?? [],
      references: rowProvenance.references ?? [],
      requireSources: table.sources.length === 0,
    };
  });
  return [{ ...tableLevel, requireSources: false }, ...rows];
}

/** 문서 종류별로 출처 검사 대상을 모은다 */
function collectTargets(document: KnowledgeDocument): ProvenanceTarget[] {
  switch (document.kind) {
    case 'glossary':
      return itemTargets('entries', document.entries);
    case 'ruleCards':
      return itemTargets('cards', document.cards);
    case 'table':
      return tableTargets(document);
    case 'schoolProfile':
      return [{ path: '', ...document, requireSources: true }];
    case 'expressionPolicy':
      // 표현 정책의 근거는 제품 정책(PRD 7.2·7.3)이라 자료 ID는 참고(references)로만 둔다
      return [{ path: '', ...document, requireSources: false }];
  }
}

/** 인용 목록의 자료 ID 형식과 존재 여부를 검사한다 */
export function checkCitations(
  file: string,
  basePath: string,
  citations: readonly Citation[],
  knownSourceIds: ReadonlySet<string>,
): ValidationIssue[] {
  return citations.flatMap((citation, index): ValidationIssue[] => {
    const path = joinPath(basePath, `[${String(index)}]`);
    if (!SOURCE_ID_PATTERN.test(citation.id)) {
      const message = `자료 ID 형식이 아닙니다: '${citation.id}' (예: SJ-P18)`;
      return [{ file, path, code: 'INVALID_SOURCE_ID', message }];
    }
    if (!knownSourceIds.has(citation.id)) {
      const message = `resource/ 자료 목록에 없는 자료 ID입니다: '${citation.id}'`;
      return [{ file, path, code: 'UNKNOWN_SOURCE_ID', message }];
    }
    return [];
  });
}

/** 출처 규칙(PLAN 3.3)을 검사한다: sources 필수, 자료 ID 형식, resource/ 존재 여부 */
export function checkProvenance(
  parsed: ParsedDocument,
  knownSourceIds: ReadonlySet<string>,
): ValidationIssue[] {
  const { file, document } = parsed;
  return collectTargets(document).flatMap((target) => {
    const issues: ValidationIssue[] = [];
    if (target.requireSources && target.sources.length === 0) {
      const message = '내용을 확인한 출처(sources)가 하나 이상 있어야 합니다';
      issues.push({
        file,
        path: joinPath(target.path, 'sources'),
        code: 'MISSING_SOURCES',
        message,
      });
    }
    const sourcesPath = joinPath(target.path, 'sources');
    const referencesPath = joinPath(target.path, 'references');
    issues.push(...checkCitations(file, sourcesPath, target.sources, knownSourceIds));
    issues.push(...checkCitations(file, referencesPath, target.references, knownSourceIds));
    return issues;
  });
}
