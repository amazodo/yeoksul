import type { KnowledgeBundle } from '../schema/document';
import { TABLE_ROW_SCHEMAS } from '../schema/table-rows';
import { buildBundle } from './bundle';
import { checkExpressions } from './expressions';
import { sortIssues, type ValidationIssue } from './issues';
import { parseKnowledgeFile, type ParsedDocument } from './parse';
import { checkProvenance } from './provenance';
import { checkCrossReferences, checkDuplicates } from './references';
import { checkRuleFacts } from './rule-facts';
import { validateTableRows, type RowSchemaRegistry } from './table-rows';

/** 검증할 파일: 표시용 경로와 내용 */
export interface SourceFile {
  path: string;
  text: string;
}

export interface ValidationOptions {
  /** resource/*.md에 정의된 자료 ID 목록 */
  knownSourceIds: ReadonlySet<string>;
  /** 테이블 행 스키마 등록부 (테스트에서 바꿔 끼울 수 있음) */
  rowSchemas?: RowSchemaRegistry;
  /** 표현 정책 문서가 꼭 있어야 하는지 (CLI는 true, 일부 문서만 넣는 테스트는 기본값 false) */
  requireExpressionPolicy?: boolean;
}

export interface ValidationResult {
  bundle: KnowledgeBundle;
  issues: ValidationIssue[];
}

/** 파일마다 YAML 파싱 → 문서 스키마 → (테이블이면) 행 스키마 검사 */
function parseAll(
  files: readonly SourceFile[],
  rowSchemas: RowSchemaRegistry,
): { parsedDocuments: ParsedDocument[]; issues: ValidationIssue[] } {
  const parsedDocuments: ParsedDocument[] = [];
  const issues: ValidationIssue[] = [];
  for (const file of files) {
    const result = parseKnowledgeFile(file.path, file.text);
    issues.push(...result.issues);
    if (result.parsed === undefined) continue;
    const { document } = result.parsed;
    if (document.kind !== 'table') {
      parsedDocuments.push(result.parsed);
      continue;
    }
    const rows = validateTableRows(file.path, document, rowSchemas);
    issues.push(...rows.issues);
    parsedDocuments.push({ file: file.path, document: rows.table });
  }
  return { parsedDocuments, issues };
}

/**
 * 지식 데이터 파일 전체를 검증한다.
 * 문서별 검사(모양·출처) 뒤에 문서 사이 검사(중복·참조)를 하고, 통과 여부와 관계없이 묶음을 돌려준다.
 */
export function validateKnowledge(
  files: readonly SourceFile[],
  options: ValidationOptions,
): ValidationResult {
  const { parsedDocuments, issues } = parseAll(files, options.rowSchemas ?? TABLE_ROW_SCHEMAS);
  for (const parsed of parsedDocuments) {
    issues.push(...checkProvenance(parsed, options.knownSourceIds));
    issues.push(...checkRuleFacts(parsed));
  }
  issues.push(...checkDuplicates(parsedDocuments));
  issues.push(...checkCrossReferences(parsedDocuments));
  issues.push(...checkExpressions(parsedDocuments, options.requireExpressionPolicy ?? false));
  const bundle = buildBundle(parsedDocuments.map((parsed) => parsed.document));
  return { bundle, issues: sortIssues(issues) };
}
