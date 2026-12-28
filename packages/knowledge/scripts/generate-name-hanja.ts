/**
 * 인명용 한자 표 생성 (T11.5).
 *   pnpm name-hanja:generate   표를 다시 만들어 packages/knowledge/src/generated/name-hanja.ts에 쓴다
 *   pnpm name-hanja:check      다시 만든 결과가 기존 파일과 같은지 확인한다 (다르면 종료 코드 1)
 * 원본: data/reference/name-hanja/characters.csv (인명용 한자 DV-D68, 획수 DV-D12).
 * 화면에서 받을 크기를 줄이려고 소리마다 '한자 + 획수 두 자리 + 오행 글자 + 흔한 글자 표시'를 이어 적는다.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { REPO_ROOT, toDisplayPath } from './cli-common';

const CSV_PATH = join(REPO_ROOT, 'data/reference/name-hanja/characters.csv');
const OUTPUT = join(REPO_ROOT, 'packages/knowledge/src/generated/name-hanja.ts');
const EXPECTED_HEADER = 'reading,hanja,radical,strokes,common';
const SHORT_HASH_LENGTH = 16;
const STROKE_DIGITS = 2;
const WRITE_FLAG = '--write';

/** 오행과 뜻이 바로 이어지는 부수 번호. w 나무·풀·대·벼 / f 불·해 / e 흙·산·밭 / m 쇠·옥·칼 / a 물·비·얼음·물고기 */
const RADICALS_BY_ELEMENT: Readonly<Record<string, readonly string[]>> = {
  w: ['75', '115', '118', '140'],
  f: ['72', '86'],
  e: ['32', '46', '102'],
  m: ['18', '96', '167'],
  a: ['15', '85', '173', '195'],
};
const NO_ELEMENT = '-';

/** 부수 번호 → 오행 글자 */
function elementLetterOf(radical: string): string {
  const found = Object.entries(RADICALS_BY_ELEMENT).find(([, list]) => list.includes(radical));
  return found?.[0] ?? NO_ELEMENT;
}

/** 한 줄 → 소리와 한 칸 */
function cellOf(line: string): { reading: string; strokes: number; cell: string } {
  const [reading = '', hanja = '', radical = '', strokes = '', common = ''] = line.split(',');
  const digits = strokes.padStart(STROKE_DIGITS, '0');
  if (Array.from(hanja).length !== 1 || digits.length !== STROKE_DIGITS)
    throw new Error(`한자나 획수가 이상합니다: ${line}`);
  const flag = common === 'true' ? '1' : '0';
  return {
    reading,
    strokes: Number(strokes),
    cell: `${hanja}${digits}${elementLetterOf(radical)}${flag}`,
  };
}

/** 소리마다 획수의 차례로 이어 적은 칸 */
function groupCells(lines: readonly string[]): Map<string, string> {
  const cells = lines.map(cellOf).sort((a, b) => a.strokes - b.strokes);
  const groups = new Map<string, string>();
  for (const { reading, cell } of cells) groups.set(reading, `${groups.get(reading) ?? ''}${cell}`);
  return new Map([...groups].sort(([a], [b]) => (a < b ? -1 : 1)));
}

/** 생성 파일 내용 */
function render(csv: string, lines: readonly string[]): string {
  const digest = createHash('sha256').update(csv).digest('hex').slice(0, SHORT_HASH_LENGTH);
  return [
    '// 자동 생성 파일 — 직접 수정하지 마세요. 다시 생성: pnpm name-hanja:generate (T11.5)',
    `// 원본: data/reference/name-hanja/characters.csv (DV-D68 · DV-D12, ${String(lines.length)}짝, sha256 ${digest}…)`,
    '',
    '/** 소리 → 인명용 한자. 한 칸은 한자, 획수 두 자리, 오행 글자(w f e m a -), 흔한 글자 표시(1 0) */',
    'export const NAME_HANJA_TABLE: Readonly<Record<string, string>> = {',
    ...[...groupCells(lines)].map(([reading, cells]) => `  ${reading}: '${cells}',`),
    '};',
    '',
  ].join('\n');
}

/** 명령 진입점 */
function main(): void {
  const csv = readFileSync(CSV_PATH, 'utf8').replace(/\r\n/g, '\n');
  const [header, ...lines] = csv.trim().split('\n');
  if (header !== EXPECTED_HEADER)
    throw new Error(`characters.csv 헤더가 다릅니다: ${header ?? ''}`);
  const rendered = render(csv, lines);
  const current = existsSync(OUTPUT) ? readFileSync(OUTPUT, 'utf8').replace(/\r\n/g, '\n') : '';
  const summary = `${String(lines.length)}짝`;
  if (process.argv.includes(WRITE_FLAG)) {
    writeFileSync(OUTPUT, rendered, 'utf8');
    process.stdout.write(`생성: ${toDisplayPath(OUTPUT)} — ${summary}\n`);
    return;
  }
  if (current !== rendered) {
    process.stderr.write(
      '인명용 한자 표가 최신이 아닙니다. pnpm name-hanja:generate를 실행하세요\n',
    );
    process.exitCode = 1;
    return;
  }
  process.stdout.write(`인명용 한자 표 · 최신 · ${summary}\n`);
}

main();
