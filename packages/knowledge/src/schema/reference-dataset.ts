import { z } from 'zod';

import { citationSchema, kebabIdSchema, provenanceShape } from './common';

/** 기준 데이터셋 상태: 계획 / 수집됨 / 다른 출처와 대조 완료 */
export const REFERENCE_STATUSES = ['planned', 'collected', 'verified'] as const;

/** 수집 방법: API 호출 / 파일 내려받기·변환 / 다른 데이터·라이브러리에서 계산 / 수작업 입력 */
export const COLLECTION_METHODS = ['api', 'download', 'derived', 'manual'] as const;

/** 스크립트로 다시 수집해야 하는 방법 */
export const SCRIPTED_COLLECTION_METHODS: readonly CollectionMethod[] = [
  'api',
  'download',
  'derived',
];

/** CSV 칸 형식 (data/reference/README.md 3절) */
export const COLUMN_TYPES = [
  'text',
  'integer',
  'decimal',
  'boolean',
  'date',
  'local-datetime',
  'utc-datetime',
  'ganji',
  'source-id',
] as const;

/** 날짜 형식 YYYY-MM-DD */
export const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/** SHA-256 16진수 소문자 64자 */
const SHA256_PATTERN = /^[0-9a-f]{64}$/;

/** 데이터 파일 이름: <표 이름>.csv 또는 <표 이름>.<조각>.csv */
const CSV_FILE_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*(?:\.[a-z0-9-]+)?\.csv$/;

/** 열 이름: camelCase */
const COLUMN_NAME_PATTERN = /^[a-z][a-zA-Z0-9]*$/;

/** 표의 열 하나 */
const columnSchema = z.strictObject({
  name: z.string().regex(COLUMN_NAME_PATTERN, { error: '열 이름은 camelCase여야 합니다' }),
  type: z.enum(COLUMN_TYPES),
  description: z.string().min(1),
  optional: z.boolean().default(false),
});

/** 표 정의: 이름, 설명, 열 목록 */
const tableSchema = z.strictObject({
  name: kebabIdSchema,
  description: z.string().min(1),
  columns: z.array(columnSchema).min(1),
});

/** 데이터 파일: 경로(폴더 기준), 표 이름, 행 수(헤더 제외), SHA-256 */
const fileSchema = z.strictObject({
  path: z
    .string()
    .regex(CSV_FILE_PATTERN, { error: "파일 이름은 '<표>.csv' 또는 '<표>.<조각>.csv'" }),
  table: kebabIdSchema,
  rows: z.number().int().nonnegative(),
  sha256: z.string().regex(SHA256_PATTERN, { error: 'SHA-256은 16진수 소문자 64자입니다' }),
});

/** 출처 사이의 불일치 한 건 */
const discrepancySchema = z.strictObject({
  description: z.string().min(1),
  sources: z.array(citationSchema).min(1),
  resolution: z.string().min(1).optional(),
});

/** 기준 데이터셋 메타 (data/reference/<id>/meta.yaml) */
export const referenceDatasetMetaSchema = z.strictObject({
  kind: z.literal('referenceDataset'),
  id: kebabIdSchema,
  title: z.string().min(1),
  purpose: z.string().min(1),
  status: z.enum(REFERENCE_STATUSES),
  collection: z.strictObject({
    method: z.enum(COLLECTION_METHODS),
    procedure: z.string().min(1),
    script: z.string().min(1).optional(),
    collectedAt: z.string().regex(ISO_DATE_PATTERN, { error: '수집일은 YYYY-MM-DD' }).optional(),
  }),
  coverage: z.string().min(1),
  license: z.string().min(1),
  tables: z.array(tableSchema).min(1),
  files: z.array(fileSchema).default([]),
  discrepancies: z.array(discrepancySchema).default([]),
  ...provenanceShape,
});

export type ReferenceStatus = (typeof REFERENCE_STATUSES)[number];
export type CollectionMethod = (typeof COLLECTION_METHODS)[number];
export type ColumnType = (typeof COLUMN_TYPES)[number];
export type ReferenceDatasetMeta = z.output<typeof referenceDatasetMetaSchema>;
export type ReferenceTable = ReferenceDatasetMeta['tables'][number];
export type ReferenceColumn = ReferenceTable['columns'][number];
export type ReferenceFile = ReferenceDatasetMeta['files'][number];
