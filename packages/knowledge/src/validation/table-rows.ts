import type { z } from 'zod';

import type { TableDocument, TableRow } from '../schema/table';
import { formatPath, joinPath, type ValidationIssue } from './issues';

export type RowSchemaRegistry = Readonly<Record<string, z.ZodType>>;

export interface TableRowsResult {
  table: TableDocument;
  issues: ValidationIssue[];
}

/** 값이 일반 객체(배열·null 제외)인지 확인한다 */
function isRecord(value: unknown): value is TableRow {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * 테이블의 각 행을 등록된 행 스키마로 검사한다.
 * 통과한 행은 스키마가 정규화한 값(출처 인용 객체 등)으로 바꾼다.
 */
export function validateTableRows(
  file: string,
  table: TableDocument,
  registry: RowSchemaRegistry,
): TableRowsResult {
  const rowSchema = registry[table.id];
  if (rowSchema === undefined) {
    const message = `행 스키마가 등록되지 않은 테이블입니다: ${table.id} (schema/table-rows.ts에 등록)`;
    return { table, issues: [{ file, path: 'id', code: 'UNREGISTERED_TABLE', message }] };
  }
  const issues: ValidationIssue[] = [];
  const rows = table.rows.map((row, index) => {
    const result = rowSchema.safeParse(row);
    if (result.success && isRecord(result.data)) return result.data;
    const rowPath = `rows[${String(index)}]`;
    for (const issue of result.error?.issues ?? []) {
      const path = joinPath(rowPath, formatPath(issue.path));
      issues.push({ file, path, code: 'SCHEMA_ERROR', message: issue.message });
    }
    return row;
  });
  return { table: { ...table, rows }, issues };
}
