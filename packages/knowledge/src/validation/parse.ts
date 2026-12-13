import { parseDocument } from 'yaml';

import { knowledgeDocumentSchema, type KnowledgeDocument } from '../schema/document';
import { formatPath, type ValidationIssue } from './issues';

/** 파싱·스키마 검사를 통과한 문서와 그 파일 경로 */
export interface ParsedDocument {
  file: string;
  document: KnowledgeDocument;
}

export interface ParseResult {
  parsed?: ParsedDocument;
  issues: ValidationIssue[];
}

/** YAML 문자열을 읽어 문서 스키마로 검사한다. 키 중복은 YAML 오류로 처리한다 */
export function parseKnowledgeFile(file: string, text: string): ParseResult {
  const yamlDocument = parseDocument(text, { uniqueKeys: true, prettyErrors: true });
  if (yamlDocument.errors.length > 0) {
    return {
      issues: yamlDocument.errors.map((error) => ({
        file,
        path: '',
        code: 'YAML_PARSE_ERROR',
        message: error.message,
      })),
    };
  }
  const result = knowledgeDocumentSchema.safeParse(yamlDocument.toJS());
  if (!result.success) {
    return {
      issues: result.error.issues.map((issue) => ({
        file,
        path: formatPath(issue.path),
        code: 'SCHEMA_ERROR',
        message: issue.message,
      })),
    };
  }
  return { parsed: { file, document: result.data }, issues: [] };
}
