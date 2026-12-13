import { z } from 'zod';

import { kebabIdSchema, provenanceShape, rowProvenanceShape } from './common';
import { DEFAULT_VARIANT } from './constants';

/**
 * 테이블 문서. 같은 테이블이라도 문헌·학파별로 값이 다르면 variant로 구분한다
 * (예: hidden-stems@modern-common, hidden-stems@yeonhae-japyeong).
 * 행의 세부 모양은 테이블마다 다르므로 행 스키마 등록부(table-rows.ts)로 검사한다.
 */
export const tableDocumentSchema = z.strictObject({
  kind: z.literal('table'),
  id: kebabIdSchema,
  variant: kebabIdSchema.default(DEFAULT_VARIANT),
  title: z.string().min(1),
  description: z.string().min(1).optional(),
  rows: z.array(z.record(z.string(), z.unknown())).min(1),
  ...provenanceShape,
});

export type TableDocument = z.output<typeof tableDocumentSchema>;
export type TableRow = TableDocument['rows'][number];

/** 행 출처 필드만 읽어 내는 스키마 (행의 다른 필드는 무시) */
export const rowProvenanceSchema = z.object(rowProvenanceShape);

/**
 * 테이블 행 스키마를 만든다. 공통 행 출처 필드(sources·references·note)를 붙이고,
 * 정의하지 않은 필드가 있으면 오류로 처리한다.
 */
export function defineRowSchema<T extends z.ZodRawShape>(shape: T) {
  return z.strictObject({ ...shape, ...rowProvenanceShape });
}

/** 테이블 참조 문자열: 'table-id@variant' */
export const TABLE_REF_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*@[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** 테이블 문서를 참조 문자열로 나타낸다 */
export function toTableRef(table: Pick<TableDocument, 'id' | 'variant'>): string {
  return `${table.id}@${table.variant}`;
}
