import { parseDocument } from 'yaml';

import { SOURCE_ID_PATTERN } from '../schema/common';
import { BRANCHES, STEMS } from '../schema/constants';
import {
  ISO_DATE_PATTERN,
  referenceDatasetMetaSchema,
  SCRIPTED_COLLECTION_METHODS,
  type ColumnType,
  type ReferenceDatasetMeta,
  type ReferenceFile,
  type ReferenceTable,
} from '../schema/reference-dataset';
import { formatPath, type IssueCode, type ValidationIssue } from './issues';
import { checkCitations } from './provenance';
import { checkChartCases } from './reference-charts';

/** 데이터셋 폴더 안의 CSV 파일 하나. 내용과 SHA-256은 호출하는 쪽(scripts/)이 읽어 준다 */
export interface ReferenceFileInput {
  path: string;
  text: string;
  sha256: string;
}

/** 데이터셋 폴더 하나 (data/reference/<directory>) */
export interface ReferenceDatasetInput {
  /** 폴더 이름 = 데이터셋 ID */
  directory: string;
  /** 출력용 폴더 경로 (예: data/reference/kasi-lunar) */
  displayPath: string;
  /** meta.yaml 내용. 파일이 없으면 undefined */
  metaText: string | undefined;
  files: readonly ReferenceFileInput[];
}

export interface ReferenceCheckOptions {
  knownSourceIds: ReadonlySet<string>;
  /** 저장소 루트 기준 경로의 수집 스크립트가 있는지 */
  scriptExists: (path: string) => boolean;
}

/** 메타 파일 이름 */
export const REFERENCE_META_FILE = 'meta.yaml';

/** CSV 첫 데이터 행의 줄 번호 (1줄은 헤더) */
const FIRST_DATA_LINE = 2;

/** 한 파일에서 보고할 CSV 칸 오류의 최대 수 (나머지는 생략) */
const MAX_CELL_ISSUES_PER_FILE = 5;

/** 육십갑자 길이 */
const SEXAGENARY_CYCLE_LENGTH = 60;

/** 육십갑자 60개 (甲子 … 癸亥) */
const SEXAGENARY_NAMES = new Set(
  Array.from(
    { length: SEXAGENARY_CYCLE_LENGTH },
    (_, index) => `${STEMS[index % STEMS.length] ?? ''}${BRANCHES[index % BRANCHES.length] ?? ''}`,
  ),
);

/** 로컬 일시 YYYY-MM-DDTHH:MM */
const LOCAL_DATETIME_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;

/** UTC 일시 YYYY-MM-DDTHH:MM(:SS)Z — 지방시(LMT) 전이처럼 초 단위 순간이 있다 */
const UTC_DATETIME_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?Z$/;

/** 정수 */
const INTEGER_PATTERN = /^-?\d+$/;

/** 십진 소수 (지수 표기 없음) */
const DECIMAL_PATTERN = /^-?\d+(?:\.\d+)?$/;

/** 값이 열 형식에 맞는지 (빈 값은 호출하는 쪽에서 따로 본다) */
function isValidCell(type: ColumnType, value: string): boolean {
  switch (type) {
    case 'text':
      return !value.includes('"');
    case 'integer':
      return INTEGER_PATTERN.test(value);
    case 'decimal':
      return DECIMAL_PATTERN.test(value);
    case 'boolean':
      return value === 'true' || value === 'false';
    case 'date':
      return ISO_DATE_PATTERN.test(value);
    case 'local-datetime':
      return LOCAL_DATETIME_PATTERN.test(value);
    case 'utc-datetime':
      return UTC_DATETIME_PATTERN.test(value);
    case 'ganji':
      return SEXAGENARY_NAMES.has(value);
    case 'source-id':
      return SOURCE_ID_PATTERN.test(value);
  }
}

/** 검증 오류 한 건을 만든다 */
function issueOf(file: string, path: string, code: IssueCode, message: string): ValidationIssue {
  return { file, path, code, message };
}

/** meta.yaml을 읽어 스키마로 검사한다 */
function parseMeta(
  file: string,
  text: string,
): { meta?: ReferenceDatasetMeta; issues: ValidationIssue[] } {
  const yamlDocument = parseDocument(text, { uniqueKeys: true });
  if (yamlDocument.errors.length > 0) {
    return {
      issues: yamlDocument.errors.map((error) =>
        issueOf(file, '', 'YAML_PARSE_ERROR', error.message),
      ),
    };
  }
  const result = referenceDatasetMetaSchema.safeParse(yamlDocument.toJS());
  if (!result.success) {
    return {
      issues: result.error.issues.map((issue) =>
        issueOf(file, formatPath(issue.path), 'SCHEMA_ERROR', issue.message),
      ),
    };
  }
  return { meta: result.data, issues: [] };
}

/** 출처 규칙: 계획 단계는 sources·references 중 하나 이상, 수집 후에는 sources 필수 */
function checkMetaProvenance(
  file: string,
  meta: ReferenceDatasetMeta,
  knownSourceIds: ReadonlySet<string>,
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const planned = meta.status === 'planned';
  const cited = planned ? meta.sources.length + meta.references.length : meta.sources.length;
  if (cited === 0) {
    const message = planned
      ? '계획한 출처(sources 또는 references)가 하나 이상 있어야 합니다'
      : '수집한 데이터의 출처(sources)가 하나 이상 있어야 합니다';
    issues.push(issueOf(file, 'sources', 'MISSING_SOURCES', message));
  }
  issues.push(...checkCitations(file, 'sources', meta.sources, knownSourceIds));
  issues.push(...checkCitations(file, 'references', meta.references, knownSourceIds));
  meta.discrepancies.forEach((item, index) => {
    const path = `discrepancies[${String(index)}].sources`;
    issues.push(...checkCitations(file, path, item.sources, knownSourceIds));
  });
  return issues;
}

/** 계획(planned) 상태: 데이터 파일과 수집일이 없어야 한다 */
function plannedStatusIssues(file: string, meta: ReferenceDatasetMeta): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  if (meta.files.length > 0) {
    const message = '계획(planned) 상태에는 데이터 파일이 없어야 합니다';
    issues.push(issueOf(file, 'files', 'REFERENCE_STATUS', message));
  }
  if (meta.collection.collectedAt !== undefined) {
    const message = '계획(planned) 상태에는 수집일이 없어야 합니다';
    issues.push(issueOf(file, 'collection.collectedAt', 'REFERENCE_STATUS', message));
  }
  return issues;
}

/** 수집 후 상태: 데이터 파일·수집일이 있고, API·내려받기는 재수집 스크립트가 있어야 한다 */
function collectedStatusIssues(
  file: string,
  meta: ReferenceDatasetMeta,
  scriptExists: (path: string) => boolean,
): ValidationIssue[] {
  const { collection } = meta;
  const issues: ValidationIssue[] = [];
  if (meta.files.length === 0) {
    const message = '수집한 데이터 파일이 하나 이상 있어야 합니다';
    issues.push(issueOf(file, 'files', 'REFERENCE_STATUS', message));
  }
  if (collection.collectedAt === undefined) {
    const message = '수집일(YYYY-MM-DD)이 있어야 합니다';
    issues.push(issueOf(file, 'collection.collectedAt', 'REFERENCE_STATUS', message));
  }
  const needsScript = SCRIPTED_COLLECTION_METHODS.includes(collection.method);
  if (needsScript && (collection.script === undefined || !scriptExists(collection.script))) {
    const message = `재수집 스크립트가 없습니다: '${collection.script ?? '(미기재)'}'`;
    issues.push(issueOf(file, 'collection.script', 'REFERENCE_SCRIPT_MISSING', message));
  }
  return issues;
}

/** 메타의 파일 목록과 실제 폴더의 CSV 파일을 맞춰 본다 */
function checkFileList(
  input: ReferenceDatasetInput,
  metaFile: string,
  meta: ReferenceDatasetMeta,
): ValidationIssue[] {
  const listed = new Set(meta.files.map((entry) => entry.path));
  const present = new Set(input.files.map((entry) => entry.path));
  const missing = meta.files
    .map((entry, index) => ({ entry, index }))
    .filter(({ entry }) => !present.has(entry.path))
    .map(({ entry, index }) =>
      issueOf(
        metaFile,
        `files[${String(index)}].path`,
        'REFERENCE_FILE_MISSING',
        `메타에 적었지만 없는 파일입니다: '${entry.path}'`,
      ),
    );
  const unlisted = input.files
    .filter((entry) => !listed.has(entry.path))
    .map((entry) =>
      issueOf(
        `${input.displayPath}/${entry.path}`,
        '',
        'REFERENCE_FILE_UNLISTED',
        '메타(files)에 적지 않은 데이터 파일입니다',
      ),
    );
  return [...missing, ...unlisted];
}

/** CSV 한 줄의 칸들을 열 정의로 검사한다. 오류가 있으면 메시지를 돌려준다 */
function rowProblem(cells: readonly string[], table: ReferenceTable): string | undefined {
  if (cells.length !== table.columns.length) {
    return `칸 수가 ${String(cells.length)}개입니다 (열 ${String(table.columns.length)}개)`;
  }
  for (const [index, column] of table.columns.entries()) {
    const value = cells[index] ?? '';
    if (value === '' && column.optional) continue;
    if (value === '' || !isValidCell(column.type, value)) {
      return `'${column.name}' 열의 값이 ${column.type} 형식이 아닙니다: '${value}'`;
    }
  }
  return undefined;
}

/** CSV 텍스트를 헤더와 데이터 행으로 나눈다 (마지막 빈 줄은 버린다) */
function splitCsv(text: string): { header: string; rows: string[] } {
  const lines = text.split('\n');
  if (lines.at(-1) === '') lines.pop();
  const [header = '', ...rows] = lines;
  return { header, rows };
}

/** 헤더와 행 수를 표 정의·메타와 대조한다 */
function shapeIssues(
  file: string,
  entry: ReferenceFile,
  table: ReferenceTable,
  csv: { header: string; rows: readonly string[] },
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const expectedHeader = table.columns.map((column) => column.name).join(',');
  if (csv.header !== expectedHeader) {
    const message = `헤더가 열 정의와 다릅니다 (기대: ${expectedHeader})`;
    issues.push(issueOf(file, 'header', 'REFERENCE_FILE_FORMAT', message));
  }
  if (csv.rows.length !== entry.rows) {
    const message = `행 수가 ${String(csv.rows.length)}개입니다 (메타: ${String(entry.rows)}개)`;
    issues.push(issueOf(file, 'rows', 'REFERENCE_FILE_FORMAT', message));
  }
  return issues;
}

/** 데이터 행의 칸을 검사한다 (앞에서부터 최대 MAX_CELL_ISSUES_PER_FILE건) */
function cellIssues(
  file: string,
  table: ReferenceTable,
  rows: readonly string[],
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  for (const [index, row] of rows.entries()) {
    const problem = rowProblem(row.split(','), table);
    if (problem === undefined) continue;
    const line = `line ${String(index + FIRST_DATA_LINE)}`;
    issues.push(issueOf(file, line, 'REFERENCE_FILE_FORMAT', problem));
    if (issues.length >= MAX_CELL_ISSUES_PER_FILE) break;
  }
  return issues;
}

/** 파일 하나의 체크섬과 CSV 형식을 검사한다 */
function checkFile(
  file: string,
  entry: ReferenceFile,
  table: ReferenceTable,
  actual: ReferenceFileInput,
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  if (actual.sha256 !== entry.sha256) {
    const message = 'SHA-256이 메타와 다릅니다 (파일을 손으로 고쳤거나 메타가 낡음)';
    issues.push(issueOf(file, '', 'REFERENCE_FILE_CHECKSUM', message));
  }
  const csv = splitCsv(actual.text);
  return [...issues, ...shapeIssues(file, entry, table, csv), ...cellIssues(file, table, csv.rows)];
}

/** 메타에 적은 파일마다 체크섬과 CSV 형식을 검사한다 (없는 파일은 파일 목록 검사가 맡는다) */
function checkFileContents(
  input: ReferenceDatasetInput,
  meta: ReferenceDatasetMeta,
): ValidationIssue[] {
  return meta.files.flatMap((entry) => {
    const actual = input.files.find((file) => file.path === entry.path);
    if (actual === undefined) return [];
    const file = `${input.displayPath}/${entry.path}`;
    const table = meta.tables.find((item) => item.name === entry.table);
    if (table === undefined) {
      const message = `메타에 정의하지 않은 표입니다: '${entry.table}'`;
      return [issueOf(file, '', 'REFERENCE_FILE_FORMAT', message)];
    }
    return checkFile(file, entry, table, actual);
  });
}

/** 메타의 id가 폴더 이름과 같은지 */
function idMismatchIssues(
  metaFile: string,
  meta: ReferenceDatasetMeta,
  directory: string,
): ValidationIssue[] {
  if (meta.id === directory) return [];
  const message = `id가 폴더 이름('${directory}')과 다릅니다`;
  return [issueOf(metaFile, 'id', 'REFERENCE_ID_MISMATCH', message)];
}

/** 데이터셋 폴더 하나를 검사한다 */
export function validateReferenceDataset(
  input: ReferenceDatasetInput,
  options: ReferenceCheckOptions,
): ValidationIssue[] {
  const metaFile = `${input.displayPath}/${REFERENCE_META_FILE}`;
  if (input.metaText === undefined) {
    return [issueOf(metaFile, '', 'REFERENCE_FILE_MISSING', 'meta.yaml이 없습니다')];
  }
  const { meta, issues } = parseMeta(metaFile, input.metaText);
  if (meta === undefined) return issues;
  return [
    ...issues,
    ...idMismatchIssues(metaFile, meta, input.directory),
    ...checkMetaProvenance(metaFile, meta, options.knownSourceIds),
    ...(meta.status === 'planned'
      ? plannedStatusIssues(metaFile, meta)
      : collectedStatusIssues(metaFile, meta, options.scriptExists)),
    ...checkFileList(input, metaFile, meta),
    ...checkFileContents(input, meta),
    ...checkChartCases(input, meta, options.knownSourceIds),
  ];
}

/** 기준 데이터셋 폴더들을 검사한다 */
export function validateReferenceDatasets(
  inputs: readonly ReferenceDatasetInput[],
  options: ReferenceCheckOptions,
): ValidationIssue[] {
  return inputs.flatMap((input) => validateReferenceDataset(input, options));
}
