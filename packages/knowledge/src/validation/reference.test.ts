import { createHash } from 'node:crypto';

import { describe, expect, it } from 'vitest';

import {
  validateReferenceDataset,
  type ReferenceDatasetInput,
  type ReferenceFileInput,
} from './reference';

const KNOWN_SOURCE_IDS = new Set(['DV-D01', 'SJ-B24']);
const EXISTING_SCRIPT = 'scripts/reference/collect-sample.ts';

const PLANNED_META = `
kind: referenceDataset
id: sample
title: 예시
purpose: 검사기 테스트
status: planned
collection:
  method: api
  procedure: 예시 절차
  script: ${EXISTING_SCRIPT}
coverage: 2000-01-01 ~ 2000-01-03
license: 예시
tables:
  - name: days
    description: 날짜 하나에 한 행
    columns:
      - { name: solarDate, type: date, description: 양력 날짜 }
      - { name: dayGanji, type: ganji, description: 일진 }
      - { name: memo, type: text, description: 메모, optional: true }
references: [DV-D01]
`;

const CSV = 'solarDate,dayGanji,memo\n2000-01-01,戊午,\n2000-01-02,己未,메모\n';

/** 문자열의 SHA-256 */
function sha256Of(text: string): string {
  return createHash('sha256').update(text, 'utf8').digest('hex');
}

/** CSV 파일 입력 */
function csvFile(text: string, path = 'days.csv'): ReferenceFileInput {
  return { path, text, sha256: sha256Of(text) };
}

/** 수집 완료 상태의 메타 (파일 하나) */
function collectedMeta(options: { rows?: number; sha256?: string; extra?: string } = {}): string {
  const lines = PLANNED_META.replace('status: planned', 'status: collected')
    .replace('references: [DV-D01]', 'sources: [DV-D01]')
    .replace('  procedure: 예시 절차', '  procedure: 예시 절차\n  collectedAt: 2026-12-20');
  const rows = String(options.rows ?? 2);
  const sha = options.sha256 ?? sha256Of(CSV);
  return `${lines}files:\n  - { path: days.csv, table: days, rows: ${rows}, sha256: ${sha} }\n${options.extra ?? ''}`;
}

/** 검사를 실행하고 (코드, 경로) 쌍을 돌려준다 */
function check(
  metaText: string | undefined,
  files: ReferenceFileInput[] = [],
  directory = 'sample',
) {
  const input: ReferenceDatasetInput = {
    directory,
    displayPath: `data/reference/${directory}`,
    metaText,
    files,
  };
  const issues = validateReferenceDataset(input, {
    knownSourceIds: KNOWN_SOURCE_IDS,
    scriptExists: (path) => path === EXISTING_SCRIPT,
  });
  return issues.map((issue) => [issue.code, issue.path]);
}

describe('기준 데이터 메타 — 계획 상태', () => {
  it('계획 상태의 메타는 파일 없이 통과한다', () => {
    expect(check(PLANNED_META)).toEqual([]);
  });

  it('meta.yaml이 없으면 REFERENCE_FILE_MISSING', () => {
    expect(check(undefined)).toEqual([['REFERENCE_FILE_MISSING', '']]);
  });

  it('id가 폴더 이름과 다르면 REFERENCE_ID_MISMATCH', () => {
    expect(check(PLANNED_META, [], 'other')).toEqual([['REFERENCE_ID_MISMATCH', 'id']]);
  });

  it('계획한 출처가 없으면 MISSING_SOURCES, 없는 자료 ID는 UNKNOWN_SOURCE_ID', () => {
    expect(check(PLANNED_META.replace('references: [DV-D01]', ''))).toEqual([
      ['MISSING_SOURCES', 'sources'],
    ]);
    expect(check(PLANNED_META.replace('[DV-D01]', '[DV-D99]'))).toEqual([
      ['UNKNOWN_SOURCE_ID', 'references[0]'],
    ]);
  });

  it('계획 상태인데 폴더에 CSV가 있으면 REFERENCE_FILE_UNLISTED', () => {
    expect(check(PLANNED_META, [csvFile(CSV)])).toEqual([['REFERENCE_FILE_UNLISTED', '']]);
  });

  it('YAML 오류와 스키마 오류를 구분한다', () => {
    expect(check('kind: [')[0]?.[0]).toBe('YAML_PARSE_ERROR');
    const badType = PLANNED_META.replace('type: date', 'type: timestamp');
    expect(check(badType)).toEqual([['SCHEMA_ERROR', 'tables[0].columns[0].type']]);
  });
});

describe('기준 데이터 메타 — 수집 상태', () => {
  it('파일·체크섬·행 수·형식이 맞으면 통과한다 (선택 열의 빈 칸 허용)', () => {
    expect(check(collectedMeta(), [csvFile(CSV)])).toEqual([]);
  });

  it('수집일이 없거나 재수집 스크립트가 없으면 오류', () => {
    const noDate = collectedMeta().replace('  collectedAt: 2026-12-20\n', '');
    expect(check(noDate, [csvFile(CSV)])).toEqual([['REFERENCE_STATUS', 'collection.collectedAt']]);
    const noScript = collectedMeta().replace(EXISTING_SCRIPT, 'scripts/missing.ts');
    expect(check(noScript, [csvFile(CSV)])).toEqual([
      ['REFERENCE_SCRIPT_MISSING', 'collection.script'],
    ]);
  });

  it('메타에 적은 파일이 없으면 REFERENCE_FILE_MISSING', () => {
    expect(check(collectedMeta(), [])).toEqual([['REFERENCE_FILE_MISSING', 'files[0].path']]);
  });

  it('파일을 고쳐 체크섬이 다르면 REFERENCE_FILE_CHECKSUM', () => {
    const edited = CSV.replace('己未', '庚申');
    expect(check(collectedMeta(), [csvFile(edited)])).toEqual([['REFERENCE_FILE_CHECKSUM', '']]);
  });

  it('행 수가 메타와 다르면 REFERENCE_FILE_FORMAT (rows)', () => {
    expect(check(collectedMeta({ rows: 3 }), [csvFile(CSV)])).toEqual([
      ['REFERENCE_FILE_FORMAT', 'rows'],
    ]);
  });

  it('헤더가 다르거나 칸 형식이 틀리면 REFERENCE_FILE_FORMAT', () => {
    const cases: [string, string][] = [
      ['solarDate,ganji,memo\n2000-01-01,戊午,\n2000-01-02,己未,메모\n', 'header'],
      ['solarDate,dayGanji,memo\n2000-01-01,甲丑,\n2000-01-02,己未,메모\n', 'line 2'],
      ['solarDate,dayGanji,memo\n2000/01/01,戊午,\n2000-01-02,己未,메모\n', 'line 2'],
      ['solarDate,dayGanji,memo\n2000-01-01,,\n2000-01-02,己未,메모\n', 'line 2'],
      ['solarDate,dayGanji,memo\n2000-01-01,戊午\n2000-01-02,己未,메모\n', 'line 2'],
    ];
    for (const [text, path] of cases) {
      const meta = collectedMeta({ sha256: sha256Of(text) });
      expect(check(meta, [csvFile(text)])).toEqual([['REFERENCE_FILE_FORMAT', path]]);
    }
  });

  it('decimal 열은 십진 소수만 받는다 (지수 표기·쉼표 소수 거부)', () => {
    const decimalMeta = (text: string) =>
      collectedMeta({ sha256: sha256Of(text) }).replace(
        '{ name: memo, type: text',
        '{ name: memo, type: decimal',
      );
    const good = 'solarDate,dayGanji,memo\n2000-01-01,戊午,126.980008\n2000-01-02,己未,-3\n';
    expect(check(decimalMeta(good), [csvFile(good)])).toEqual([]);
    for (const value of ['1e3', '126.', '.5', '12a']) {
      const bad = `solarDate,dayGanji,memo\n2000-01-01,戊午,${value}\n2000-01-02,己未,1\n`;
      expect(check(decimalMeta(bad), [csvFile(bad)])).toEqual([
        ['REFERENCE_FILE_FORMAT', 'line 2'],
      ]);
    }
  });

  it('출처 간 불일치 목록의 자료 ID도 검사한다', () => {
    const extra = 'discrepancies:\n  - { description: 날짜가 다름, sources: [SJ-B24, XX-Y01] }\n';
    expect(check(collectedMeta({ extra }), [csvFile(CSV)])).toEqual([
      ['INVALID_SOURCE_ID', 'discrepancies[0].sources[1]'],
    ]);
  });
});
