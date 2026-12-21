/**
 * 국내 출생지 좌표 표 생성 (T1.7).
 *   pnpm places:generate   표를 다시 만들어 packages/engine/src/generated/place-table.ts에 쓴다
 *   pnpm places:check      다시 만든 결과가 기존 파일과 같은지 확인한다 (다르면 종료 코드 1)
 * 원본: data/reference/kr-places/places.csv (기상청 동네예보 지점 좌표, DV-D30).
 * 헤더, 행정구역코드 중복, 경위도 소수 자릿수(둘째 자리 이상, PLAN T1.7 완료 조건)를 확인한다.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { REPO_ROOT, toDisplayPath } from './cli-common';

const DATASET_DIR = join(REPO_ROOT, 'data/reference/kr-places');
const CSV_PATH = join(DATASET_DIR, 'places.csv');
const META_PATH = join(DATASET_DIR, 'meta.yaml');
const OUTPUT = join(REPO_ROOT, 'packages/engine/src/generated/place-table.ts');
const EXPECTED_HEADER = 'code,province,district,longitude,latitude,updatedOn';
const SHORT_HASH_LENGTH = 16;
const WRITE_FLAG = '--write';

/** 경위도 형식: 소수 둘째 자리 이상 */
const COORDINATE_PATTERN = /^\d{2,3}\.\d{2,}$/;

/** 원본 한 줄 */
interface PlaceRow {
  code: string;
  province: string;
  district: string;
  longitude: string;
  latitude: string;
}

/** 원본 CSV를 읽고 검사한다 */
function readPlaces(csv: string): PlaceRow[] {
  const [header, ...lines] = csv.trim().split('\n');
  if (header !== EXPECTED_HEADER) throw new Error(`places.csv 헤더가 다릅니다: ${header ?? ''}`);
  const codes = new Set<string>();
  return lines.map((line) => {
    const [code = '', province = '', district = '', longitude = '', latitude = ''] =
      line.split(',');
    if (codes.has(code)) throw new Error(`행정구역코드가 겹칩니다: ${code}`);
    codes.add(code);
    if (!COORDINATE_PATTERN.test(longitude) || !COORDINATE_PATTERN.test(latitude))
      throw new Error(`경위도는 소수 둘째 자리 이상이어야 합니다: ${line}`);
    return { code, province, district, longitude, latitude };
  });
}

/** meta.yaml 비고에서 원본 파일 이름 */
function sourceFileName(meta: string): string {
  const name = /원본 (\S+\.xlsx)/.exec(meta)?.[1];
  if (name === undefined) throw new Error('meta.yaml에서 원본 파일 이름을 찾지 못했습니다');
  return name;
}

/** 생성 파일 내용 */
function render(rows: readonly PlaceRow[], csv: string, source: string): string {
  const digest = createHash('sha256').update(csv).digest('hex').slice(0, SHORT_HASH_LENGTH);
  const lines = rows.map(
    (row) =>
      `    ['${row.code}', '${row.province}', '${row.district}', ${row.longitude}, ${row.latitude}],`,
  );
  return [
    '// 자동 생성 파일 — 직접 수정하지 마세요. 다시 생성: pnpm places:generate (T1.7)',
    `// 원본: data/reference/kr-places/places.csv (기상청 동네예보 지점 좌표 DV-D30, ${String(rows.length)}곳, sha256 ${digest}…)`,
    '',
    '/** 출생지 한 곳: [행정구역코드, 시·도, 시·군·구(시·도 행은 빈 문자열), 경도, 위도] */',
    'export type PlaceTableRow = readonly [string, string, string, number, number];',
    '',
    '/** 국내 시·도·시·군·구 대표 좌표 표 */',
    'export const PLACE_TABLE: { readonly source: string; readonly places: readonly PlaceTableRow[] } = {',
    `  source: '${source}',`,
    '  places: [',
    ...lines,
    '  ],',
    '};',
    '',
  ].join('\n');
}

/** 명령 진입점 */
function main(): void {
  const csv = readFileSync(CSV_PATH, 'utf8').replace(/\r\n/g, '\n');
  const rows = readPlaces(csv);
  const rendered = render(rows, csv, sourceFileName(readFileSync(META_PATH, 'utf8')));
  const current = existsSync(OUTPUT) ? readFileSync(OUTPUT, 'utf8').replace(/\r\n/g, '\n') : '';
  const summary = `${String(rows.length)}곳`;
  if (process.argv.includes(WRITE_FLAG)) {
    writeFileSync(OUTPUT, rendered, 'utf8');
    process.stdout.write(`생성: ${toDisplayPath(OUTPUT)} — ${summary}\n`);
    return;
  }
  if (current !== rendered) {
    process.stderr.write('출생지 좌표 표가 최신이 아닙니다. pnpm places:generate를 실행하세요\n');
    process.exitCode = 1;
    return;
  }
  process.stdout.write(`출생지 좌표 표 · 최신 · ${summary}\n`);
}

main();
