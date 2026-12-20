/**
 * 절입 시각 표 생성 (T1.4, ADR-0004).
 *   pnpm solar-terms:generate   표를 다시 만들어 packages/engine/src/generated/solar-term-table.ts에 쓴다
 *   pnpm solar-terms:check      다시 만든 결과가 기존 파일과 같은지 확인한다 (다르면 종료 코드 1)
 * 1920~2028년은 KASI 24절기(data/reference/kasi-solar-terms), 그 밖의 해는 astronomy-engine 계산값을
 * 분 단위로 반올림해 쓴다. KASI 연도에서 계산값과 KASI 값이 2분 넘게 다르면 실패한다.
 * 생성 파일은 지식 패키지와 같이 src/generated/에 두어 Prettier·ESLint 대상에서 뺀다.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { SearchSunLongitude } from 'astronomy-engine';

import { getTableRows } from '../src/tables';
import { PACKAGE_DIR, REPO_ROOT, toDisplayPath } from './cli-common';

const FIRST_YEAR = 1900;
const LAST_YEAR = 2150;
const TERMS_PER_YEAR = 24;
/** 해의 첫 절기 소한의 황경 */
const FIRST_LONGITUDE = 285;
const LONGITUDE_STEP = 15;
const FULL_CIRCLE = 360;
const MINUTE_MS = 60_000;
const DAY_MINUTES = 1440;
const KST_OFFSET_MINUTES = 540;
const MAX_KASI_DIFF_MINUTES = 2;
const MIN_INTERVAL_DAYS = 14;
const MAX_INTERVAL_DAYS = 17;
const SEARCH_BEFORE_DAYS = 10;
const SEARCH_WINDOW_DAYS = 20;
const ENCODING_RADIX = 36;
const SECONDS_PER_MINUTE = 60;
/** 머리말에 적을 KASI 파일 체크섬 앞부분 길이 */
const SHORT_HASH_LENGTH = 16;
/** 일수를 적을 때 소수 자릿수 */
const DAY_DIGITS = 2;
/** 오류 메시지에 보여 줄 문제 칸 수 */
const SAMPLE_COUNT = 3;
const WRITE_FLAG = '--write';

const KASI_CSV = join(REPO_ROOT, 'data/reference/kasi-solar-terms/solar-terms.csv');
const OUTPUT = join(REPO_ROOT, 'packages/engine/src/generated/solar-term-table.ts');

/** 표의 한 칸 */
interface Entry {
  year: number;
  longitude: number;
  minute: number;
  source: 'kasi' | 'computed';
  /** KASI 연도에서 계산값 − KASI (초, 반올림 전) */
  diffSeconds?: number;
}

/** 해 안의 순번(0 = 소한)의 황경 */
function longitudeAt(index: number): number {
  return (FIRST_LONGITUDE + LONGITUDE_STEP * index) % FULL_CIRCLE;
}

/** 'YYYY-MM-DDTHH:MM'(24:00 포함, UTC+9)을 UTC 분으로 */
function kasiMinute(local: string): number {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(local);
  if (match === null) throw new Error(`KASI 시각을 읽을 수 없습니다: '${local}'`);
  const [, year, month, day, hour, minute] = match.map(Number);
  const utc = Date.UTC(year ?? 0, (month ?? 1) - 1, day ?? 1, hour ?? 0, minute ?? 0);
  return utc / MINUTE_MS - KST_OFFSET_MINUTES;
}

/** KASI 절입 시각: '연도:황경' → UTC 분 (연도는 KASI가 적은 날짜의 연도) */
function readKasi(): Map<string, number> {
  const longitudes = new Map(getTableRows('solar-terms').map((row) => [row.korean, row.longitude]));
  const [, ...lines] = readFileSync(KASI_CSV, 'utf8').trim().split('\n');
  return new Map(
    lines.map((line) => {
      const [name = '', , local = ''] = line.split(',');
      const longitude = longitudes.get(name);
      if (longitude === undefined) throw new Error(`모르는 절기 이름입니다: '${name}'`);
      const year = /^\d{4}/.exec(local)?.[0] ?? '';
      return [`${year}:${String(longitude)}`, kasiMinute(local)];
    }),
  );
}

/** astronomy-engine으로 황경에 닿는 순간(밀리초)을 찾는다 */
function computeMs(longitude: number, guessMs: number): number {
  const start = new Date(guessMs - SEARCH_BEFORE_DAYS * DAY_MINUTES * MINUTE_MS);
  const found = SearchSunLongitude(longitude, start, SEARCH_WINDOW_DAYS);
  if (found === null) throw new Error(`황경 ${String(longitude)}°를 찾지 못했습니다`);
  return found.date.getTime();
}

/** 한 칸을 만든다: KASI 연도면 KASI 값(차이 검사), 아니면 계산값 */
function makeEntry(
  year: number,
  longitude: number,
  computedMs: number,
  kasi: Map<string, number>,
): Entry {
  const computed = Math.round(computedMs / MINUTE_MS);
  const kasiValue = kasi.get(`${String(year)}:${String(longitude)}`);
  if (kasiValue === undefined) return { year, longitude, minute: computed, source: 'computed' };
  if (Math.abs(computed - kasiValue) > MAX_KASI_DIFF_MINUTES) {
    throw new Error(
      `${String(year)}년 황경 ${String(longitude)}°: 계산값과 KASI가 ${String(computed - kasiValue)}분 다릅니다`,
    );
  }
  const diffSeconds = (computedMs - kasiValue * MINUTE_MS) / (MINUTE_MS / SECONDS_PER_MINUTE);
  return { year, longitude, minute: kasiValue, source: 'kasi', diffSeconds };
}

/** 1900~2150년 표를 만든다 */
function buildTable(): Entry[] {
  const kasi = readKasi();
  const entries: Entry[] = [];
  let guessMs = Date.UTC(FIRST_YEAR, 0, 1);
  for (let year = FIRST_YEAR; year <= LAST_YEAR; year += 1) {
    for (let index = 0; index < TERMS_PER_YEAR; index += 1) {
      const longitude = longitudeAt(index);
      const computedMs = computeMs(longitude, guessMs);
      entries.push(makeEntry(year, longitude, computedMs, kasi));
      guessMs = computedMs + LONGITUDE_STEP * DAY_MINUTES * MINUTE_MS;
    }
  }
  return entries;
}

/**
 * KASI 값이 연도 범위 안에서 빠짐없이 쓰였는지 확인한다.
 * 엔진은 kasiFirstYear~kasiLastYear 연도를 모두 'kasi' 출처로 표시하므로, 범위 안에 계산값이 섞이면 안 된다.
 */
function validateSources(entries: readonly Entry[]): void {
  const kasiYears = entries.filter((entry) => entry.source === 'kasi').map((entry) => entry.year);
  const first = Math.min(...kasiYears);
  const last = Math.max(...kasiYears);
  const mixed = entries.filter(
    (entry) => (entry.year >= first && entry.year <= last) !== (entry.source === 'kasi'),
  );
  if (mixed.length > 0) {
    const sample = mixed
      .slice(0, SAMPLE_COUNT)
      .map((entry) => `${String(entry.year)}년 ${String(entry.longitude)}°`)
      .join(', ');
    throw new Error(
      `KASI 연도 범위(${String(first)}~${String(last)}) 안에 KASI 값이 없는 칸이 있습니다: ${sample}`,
    );
  }
}

/** 시간 순서와 절기 사이 간격(14~17일)을 확인한다 */
function validate(entries: readonly Entry[]): void {
  validateSources(entries);
  entries.slice(1).forEach((entry, index) => {
    const days = (entry.minute - (entries[index]?.minute ?? 0)) / DAY_MINUTES;
    if (days < MIN_INTERVAL_DAYS || days > MAX_INTERVAL_DAYS) {
      throw new Error(
        `${String(entry.year)}년 황경 ${String(entry.longitude)}°: 앞 절기와 ${days.toFixed(DAY_DIGITS)}일 간격`,
      );
    }
  });
}

/** KASI 연도의 차이 요약 (머리말 주석용) */
function summarize(entries: readonly Entry[]): string {
  const diffs = entries.flatMap((entry) =>
    entry.diffSeconds === undefined ? [] : [entry.diffSeconds],
  );
  const sameMinute = entries.filter(
    (entry) =>
      entry.diffSeconds !== undefined &&
      Math.round(entry.minute + entry.diffSeconds / SECONDS_PER_MINUTE) === entry.minute,
  ).length;
  const maxAbs = Math.max(...diffs.map(Math.abs));
  const mean = diffs.reduce((sum, value) => sum + value, 0) / diffs.length;
  return `KASI ${String(diffs.length)}개와 계산값 비교: 평균 ${mean.toFixed(1)}초, 최대 ${maxAbs.toFixed(1)}초, 분 반올림 후 같은 분 ${String(sameMinute)}개`;
}

/** 생성 파일 머리말 주석: 출처·버전·KASI 비교 요약 */
function headerLines(entries: readonly Entry[]): string[] {
  const kasiSha = createHash('sha256').update(readFileSync(KASI_CSV)).digest('hex');
  const packageJson = JSON.parse(readFileSync(join(PACKAGE_DIR, 'package.json'), 'utf8')) as {
    devDependencies: Record<string, string>;
  };
  const engineVersion = packageJson.devDependencies['astronomy-engine'] ?? '?';
  return [
    '// 자동 생성 파일 — 직접 수정하지 마세요. 다시 생성: pnpm solar-terms:generate (ADR-0004, T1.4)',
    `// 1920~2028년: KASI 24절기 (data/reference/kasi-solar-terms/solar-terms.csv, sha256 ${kasiSha.slice(0, SHORT_HASH_LENGTH)}…)`,
    `// 그 밖의 해: astronomy-engine ${engineVersion} 계산값을 분 단위로 반올림`,
    `// ${summarize(entries)}`,
    '',
  ];
}

/** 생성 파일 내용 */
function render(entries: readonly Entry[]): string {
  const kasiYears = entries.filter((entry) => entry.source === 'kasi').map((entry) => entry.year);
  const intervals = entries
    .slice(1)
    .map((entry, index) => (entry.minute - (entries[index]?.minute ?? 0)).toString(ENCODING_RADIX));
  return [
    ...headerLines(entries),
    '/** 절입 시각 표: 1900년 소한부터 2150년 동지까지, 해마다 소한(285°)부터 24개 */',
    'export const SOLAR_TERM_TABLE = {',
    `  firstYear: ${String(FIRST_YEAR)},`,
    `  lastYear: ${String(LAST_YEAR)},`,
    '  /** KASI 공식값을 쓴 연도 범위 (그 밖은 계산값) */',
    `  kasiFirstYear: ${String(Math.min(...kasiYears))},`,
    `  kasiLastYear: ${String(Math.max(...kasiYears))},`,
    '  /** 첫 절기(1900년 소한)의 UTC 순간: 유닉스 기준 분 */',
    `  firstMinute: ${String(entries[0]?.minute ?? 0)},`,
    `  /** 이어지는 절기 사이 간격(분)을 ${String(ENCODING_RADIX)}진수로 쉼표로 이은 문자열 */`,
    `  intervals: '${intervals.join(',')}',`,
    '} as const;',
    '',
  ].join('\n');
}

/** 명령 진입점 */
function main(): void {
  const entries = buildTable();
  validate(entries);
  const rendered = render(entries);
  const current = existsSync(OUTPUT) ? readFileSync(OUTPUT, 'utf8').replace(/\r\n/g, '\n') : '';
  if (process.argv.includes(WRITE_FLAG)) {
    writeFileSync(OUTPUT, rendered, 'utf8');
    process.stdout.write(
      `생성: ${toDisplayPath(OUTPUT)} (${String(entries.length)}개)\n${summarize(entries)}\n`,
    );
    return;
  }
  if (current !== rendered) {
    process.stderr.write(
      '절입 시각 표가 최신이 아닙니다. pnpm solar-terms:generate를 실행하세요\n',
    );
    process.exitCode = 1;
    return;
  }
  process.stdout.write(`절입 시각 표 ${String(entries.length)}개 · 최신 · ${summarize(entries)}\n`);
}

main();
