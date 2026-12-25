/** 검증 오류 코드 */
export type IssueCode =
  | 'YAML_PARSE_ERROR'
  | 'SCHEMA_ERROR'
  | 'MISSING_SOURCES'
  | 'INVALID_SOURCE_ID'
  | 'UNKNOWN_SOURCE_ID'
  | 'DUPLICATE_ID'
  | 'UNREGISTERED_TABLE'
  | 'UNKNOWN_TABLE_REFERENCE'
  | 'UNKNOWN_GLOSSARY_REFERENCE'
  | 'UNKNOWN_PROFILE_REFERENCE'
  | 'UNKNOWN_RULE_FACT'
  | 'RULE_FACT_VALUE'
  | 'STALE_GENERATED'
  | 'REFERENCE_ID_MISMATCH'
  | 'REFERENCE_STATUS'
  | 'REFERENCE_SCRIPT_MISSING'
  | 'REFERENCE_FILE_MISSING'
  | 'REFERENCE_FILE_UNLISTED'
  | 'REFERENCE_FILE_CHECKSUM'
  | 'REFERENCE_FILE_FORMAT'
  | 'REFERENCE_CHART_CASE'
  | 'MISSING_EXPRESSION_POLICY'
  | 'EXPRESSION_EXAMPLE'
  | 'EXPRESSION_ERROR'
  | 'EXPRESSION_WARNING'
  | 'MISSING_REMEDY';

/** 검증 오류 한 건: 어느 파일의 어느 위치에서 무엇이 잘못됐는지 */
export interface ValidationIssue {
  file: string;
  path: string;
  code: IssueCode;
  message: string;
}

/** 경로 조각 배열을 'entries[2].sources[0]' 형태 문자열로 바꾼다 */
export function formatPath(segments: readonly PropertyKey[]): string {
  let result = '';
  for (const segment of segments) {
    if (typeof segment === 'number') {
      result += `[${String(segment)}]`;
    } else {
      result = joinPath(result, String(segment));
    }
  }
  return result;
}

/** 상위 경로와 하위 경로를 점으로 잇는다 (상위가 비어 있으면 하위만) */
export function joinPath(base: string, child: string): string {
  if (base === '') return child;
  if (child === '' || child.startsWith('[')) return `${base}${child}`;
  return `${base}.${child}`;
}

/** 오류를 파일 → 경로 → 코드 순으로 정렬한다 (출력 순서를 고정) */
export function sortIssues(issues: readonly ValidationIssue[]): ValidationIssue[] {
  return [...issues].sort(
    (a, b) =>
      compareText(a.file, b.file) || compareText(a.path, b.path) || compareText(a.code, b.code),
  );
}

/** 문자열을 코드 포인트 순으로 비교한다 (환경에 따라 결과가 바뀌지 않도록 localeCompare를 쓰지 않음) */
export function compareText(a: string, b: string): number {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}
