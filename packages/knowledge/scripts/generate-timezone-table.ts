/**
 * 한국 표준시·서머타임 전이 표 생성 (T1.6).
 *   pnpm timezone:generate   표를 다시 만들어 packages/engine/src/generated/timezone-table.ts에 쓴다
 *   pnpm timezone:check      다시 만든 결과가 기존 파일과 같은지 확인한다 (다르면 종료 코드 1)
 * 원본: data/reference/timezone-transitions/transitions.csv (tzdata Asia/Seoul, T1.2(c)).
 * 전이가 시간 순서이고 앞 전이의 '후' 오프셋이 다음 전이의 '전' 오프셋과 같은지 확인한다.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { REPO_ROOT, toDisplayPath } from './cli-common';

const DATASET_DIR = join(REPO_ROOT, 'data/reference/timezone-transitions');
const CSV_PATH = join(DATASET_DIR, 'transitions.csv');
const META_PATH = join(DATASET_DIR, 'meta.yaml');
const OUTPUT = join(REPO_ROOT, 'packages/engine/src/generated/timezone-table.ts');
const MS_PER_SECOND = 1000;
const SHORT_HASH_LENGTH = 16;
const WRITE_FLAG = '--write';

/** 원본 한 줄 */
interface TransitionRow {
  utcSeconds: number;
  offsetBefore: number;
  offsetAfter: number;
  isDst: boolean;
}

/** 원본 CSV를 읽는다 */
function readTransitions(csv: string): TransitionRow[] {
  const [, ...lines] = csv.trim().split('\n');
  return lines.map((line) => {
    const [instant = '', before, after, isDst] = line.trim().split(',');
    const epochMs = Date.parse(instant);
    if (Number.isNaN(epochMs)) throw new Error(`전이 순간을 읽을 수 없습니다: ${instant}`);
    return {
      utcSeconds: epochMs / MS_PER_SECOND,
      offsetBefore: Number(before),
      offsetAfter: Number(after),
      isDst: isDst === 'true',
    };
  });
}

/** 시간 순서와 오프셋 연속성을 확인한다 */
function validate(rows: readonly TransitionRow[]): void {
  if (rows.length === 0) throw new Error('전이가 하나도 없습니다');
  rows.slice(1).forEach((row, offset) => {
    const previous = rows[offset];
    if (previous === undefined) return;
    if (row.utcSeconds <= previous.utcSeconds)
      throw new Error(`전이 순서가 잘못되었습니다: ${String(row.utcSeconds)}`);
    if (row.offsetBefore !== previous.offsetAfter)
      throw new Error(`오프셋이 이어지지 않습니다: ${String(row.utcSeconds)}`);
  });
}

/** meta.yaml 비고에서 tzdata 버전 (예: 2026b) */
function tzdataVersion(meta: string): string {
  const version = /tzdata (\d{4}[a-z])/.exec(meta)?.[1];
  if (version === undefined) throw new Error('meta.yaml에서 tzdata 버전을 찾지 못했습니다');
  return version;
}

/** 생성 파일 내용 */
function render(rows: readonly TransitionRow[], csv: string, version: string): string {
  const digest = createHash('sha256').update(csv).digest('hex').slice(0, SHORT_HASH_LENGTH);
  const lines = rows.map(
    (row) => `    [${String(row.utcSeconds)}, ${String(row.offsetAfter)}, ${String(row.isDst)}],`,
  );
  return [
    '// 자동 생성 파일 — 직접 수정하지 마세요. 다시 생성: pnpm timezone:generate (T1.6)',
    `// 원본: data/reference/timezone-transitions/transitions.csv (tzdata ${version} Asia/Seoul, 전이 ${String(rows.length)}건, sha256 ${digest}…)`,
    '',
    '/** 한국 표준시·서머타임 전이 표 */',
    'export const TIMEZONE_TABLE = {',
    `  tzdataVersion: '${version}',`,
    '  /** 첫 전이 전의 UTC 오프셋 (초, 지방시 LMT) */',
    `  initialOffsetSeconds: ${String(rows[0]?.offsetBefore ?? 0)},`,
    '  /** 전이마다 [전이 순간(유닉스 초), 전이 후 UTC 오프셋(초), 전이 후 서머타임 여부] */',
    '  transitions: [',
    ...lines,
    '  ],',
    '} as const;',
    '',
  ].join('\n');
}

/** 명령 진입점 */
function main(): void {
  const csv = readFileSync(CSV_PATH, 'utf8').replace(/\r\n/g, '\n');
  const rows = readTransitions(csv);
  validate(rows);
  const rendered = render(rows, csv, tzdataVersion(readFileSync(META_PATH, 'utf8')));
  const current = existsSync(OUTPUT) ? readFileSync(OUTPUT, 'utf8').replace(/\r\n/g, '\n') : '';
  const summary = `전이 ${String(rows.length)}건`;
  if (process.argv.includes(WRITE_FLAG)) {
    writeFileSync(OUTPUT, rendered, 'utf8');
    process.stdout.write(`생성: ${toDisplayPath(OUTPUT)} — ${summary}\n`);
    return;
  }
  if (current !== rendered) {
    process.stderr.write('시간대 전이 표가 최신이 아닙니다. pnpm timezone:generate를 실행하세요\n');
    process.exitCode = 1;
    return;
  }
  process.stdout.write(`시간대 전이 표 · 최신 · ${summary}\n`);
}

main();
