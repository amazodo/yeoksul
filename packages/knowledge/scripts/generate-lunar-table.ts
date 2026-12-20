/**
 * 음력 달 표 생성 (T1.5).
 *   pnpm lunar:generate   표를 다시 만들어 packages/engine/src/generated/lunar-table.ts에 쓴다
 *   pnpm lunar:check      다시 만든 결과가 기존 파일과 같은지 확인한다 (다르면 종료 코드 1)
 * 원본: data/reference/kasi-lunar/days.*.csv (KASI 음양력, 1908-01-01 ~ 2050-12-31).
 * 달마다 '길이(29/30) × 윤달 여부'를 한 글자로 적고, 시작일·달 번호는 엔진이 앞 달에서 이어 계산한다.
 * 이어 계산한 값이 원본과 하나라도 다르면 실패한다.
 */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { REPO_ROOT, toDisplayPath } from './cli-common';

const LUNAR_DIR = join(REPO_ROOT, 'data/reference/kasi-lunar');
const OUTPUT = join(REPO_ROOT, 'packages/engine/src/generated/lunar-table.ts');
const DAY_MS = 86_400_000;
const SHORT_MONTH = 29;
const LONG_MONTH = 30;
const MONTHS_PER_YEAR = 12;
const LONG_FLAG = 1;
const LEAP_FLAG = 2;
const SHORT_HASH_LENGTH = 16;
const WRITE_FLAG = '--write';

/** 원본 한 줄 */
interface DayRow {
  epochDay: number;
  year: number;
  month: number;
  day: number;
  leap: boolean;
}

/** 음력 달 하나 */
interface LunarMonth {
  startDay: number;
  /** 자료에 있는 마지막 음력일 (가운데 달은 달 길이) */
  lastSeenDay: number;
  year: number;
  month: number;
  leap: boolean;
}

/** 'YYYY-MM-DD' → 유닉스 기준 일 */
function epochDayOf(iso: string): number {
  const [year = 0, month = 1, day = 1] = iso.split('-').map(Number);
  return Date.UTC(year, month - 1, day) / DAY_MS;
}

/** 원본 CSV 파일 목록 (연도 순) */
function sourceFiles(): string[] {
  return readdirSync(LUNAR_DIR)
    .filter((name) => /^days\.\d{4}\.csv$/.test(name))
    .sort()
    .map((name) => join(LUNAR_DIR, name));
}

/** 원본을 날짜 순으로 읽는다 */
function readDays(files: readonly string[]): DayRow[] {
  return files.flatMap((file) => {
    const [, ...lines] = readFileSync(file, 'utf8').trim().split('\n');
    return lines.map((line) => {
      const [solarDate = '', year, month, day, leap] = line.split(',');
      return {
        epochDay: epochDayOf(solarDate),
        year: Number(year),
        month: Number(month),
        day: Number(day),
        leap: leap === 'true',
      };
    });
  });
}

/** 날짜들을 음력 달로 묶는다 (날짜가 하루씩 이어지고 음력일이 1씩 늘어나는지 함께 확인) */
function groupMonths(days: readonly DayRow[]): LunarMonth[] {
  const months: LunarMonth[] = [];
  days.forEach((row, index) => {
    const previous = days[index - 1];
    if (previous !== undefined && row.epochDay !== previous.epochDay + 1) {
      throw new Error(
        `날짜가 끊깁니다: 유닉스 일 ${String(previous.epochDay)} → ${String(row.epochDay)}`,
      );
    }
    const current = months.at(-1);
    const sameMonth =
      current?.year === row.year && current.month === row.month && current.leap === row.leap;
    if (current !== undefined && sameMonth) {
      if (row.day !== current.lastSeenDay + 1)
        throw new Error(`음력일이 이어지지 않습니다: 유닉스 일 ${String(row.epochDay)}`);
      current.lastSeenDay = row.day;
      return;
    }
    const startDay = row.epochDay - (row.day - 1);
    months.push({
      startDay,
      lastSeenDay: row.day,
      year: row.year,
      month: row.month,
      leap: row.leap,
    });
  });
  return months;
}

/** 앞 달에서 이어 계산한 다음 달 번호·연도 (윤달은 앞 달과 같은 번호) */
function nextMonth(previous: LunarMonth, isLeap: boolean): { year: number; month: number } {
  if (isLeap) return { year: previous.year, month: previous.month };
  const wraps = previous.month === MONTHS_PER_YEAR;
  return { year: previous.year + (wraps ? 1 : 0), month: wraps ? 1 : previous.month + 1 };
}

/** 길이(마지막 달 제외 29/30), 시작일 연속, 이어 계산한 달 번호가 원본과 같은지 확인한다 */
function validate(months: readonly LunarMonth[]): void {
  months.slice(1).forEach((month, offset) => {
    const previous = months[offset];
    if (previous === undefined) return;
    const label = `${String(month.year)}년 ${month.leap ? '윤' : ''}${String(month.month)}월`;
    if (previous.lastSeenDay !== SHORT_MONTH && previous.lastSeenDay !== LONG_MONTH) {
      throw new Error(`${label} 앞 달의 길이가 ${String(previous.lastSeenDay)}일입니다`);
    }
    if (month.startDay !== previous.startDay + previous.lastSeenDay)
      throw new Error(`${label}: 시작일이 이어지지 않습니다`);
    const derived = nextMonth(previous, month.leap);
    if (derived.year !== month.year || derived.month !== month.month) {
      throw new Error(
        `${label}: 이어 계산한 달은 ${String(derived.year)}년 ${String(derived.month)}월입니다`,
      );
    }
  });
}

/** 달 하나의 글자: 0 = 29일, 1 = 30일, 2 = 29일 윤달, 3 = 30일 윤달 (길이를 모르는 마지막 달은 30일로 둔다) */
function monthCode(month: LunarMonth, isLast: boolean): string {
  const isLong = isLast || month.lastSeenDay === LONG_MONTH;
  return String((isLong ? LONG_FLAG : 0) + (month.leap ? LEAP_FLAG : 0));
}

/** 생성 파일 머리말: 원본 파일 수·일수·체크섬, 달·윤달 수 */
function headerLines(
  months: readonly LunarMonth[],
  days: readonly DayRow[],
  files: readonly string[],
): string[] {
  const hash = createHash('sha256');
  for (const file of files) hash.update(readFileSync(file));
  const leapCount = months.filter((month) => month.leap).length;
  const digest = hash.digest('hex').slice(0, SHORT_HASH_LENGTH);
  return [
    '// 자동 생성 파일 — 직접 수정하지 마세요. 다시 생성: pnpm lunar:generate (T1.5)',
    `// 원본: data/reference/kasi-lunar (KASI 음양력, 파일 ${String(files.length)}개, ${String(days.length)}일, sha256 ${digest}…)`,
    `// 음력 달 ${String(months.length)}개, 윤달 ${String(leapCount)}개`,
    '',
  ];
}

/** 생성 파일 내용 */
function render(
  months: readonly LunarMonth[],
  days: readonly DayRow[],
  files: readonly string[],
): string {
  const first = months[0];
  const codes = months
    .map((month, index) => monthCode(month, index === months.length - 1))
    .join('');
  return [
    ...headerLines(months, days, files),
    '/** 음력 달 표: KASI 자료 범위의 모든 음력 달을 시간 순서로 */',
    'export const LUNAR_TABLE = {',
    '  /** KASI 자료 범위 (양력, 유닉스 기준 일) */',
    `  firstDay: ${String(days[0]?.epochDay ?? 0)},`,
    `  lastDay: ${String(days.at(-1)?.epochDay ?? 0)},`,
    '  /** 첫 음력 달의 시작일(유닉스 기준 일, 자료 범위 앞일 수 있다)과 음력 연·월·윤달 */',
    `  firstMonthStartDay: ${String(first?.startDay ?? 0)},`,
    `  firstLunarYear: ${String(first?.year ?? 0)},`,
    `  firstLunarMonth: ${String(first?.month ?? 0)},`,
    `  firstIsLeap: ${String(first?.leap ?? false)},`,
    '  /** 달마다 한 글자: 0 = 29일, 1 = 30일, 2 = 29일 윤달, 3 = 30일 윤달. 마지막 달은 자료가 중간에서 끝나 30일로 둔다 */',
    `  months: '${codes}',`,
    '} as const;',
    '',
  ].join('\n');
}

/** 명령 진입점 */
function main(): void {
  const files = sourceFiles();
  const days = readDays(files);
  const months = groupMonths(days);
  validate(months);
  const rendered = render(months, days, files);
  const current = existsSync(OUTPUT) ? readFileSync(OUTPUT, 'utf8').replace(/\r\n/g, '\n') : '';
  const summary = `음력 달 ${String(months.length)}개 (윤달 ${String(months.filter((month) => month.leap).length)}개), ${String(days.length)}일`;
  if (process.argv.includes(WRITE_FLAG)) {
    writeFileSync(OUTPUT, rendered, 'utf8');
    process.stdout.write(`생성: ${toDisplayPath(OUTPUT)} — ${summary}\n`);
    return;
  }
  if (current !== rendered) {
    process.stderr.write('음력 달 표가 최신이 아닙니다. pnpm lunar:generate를 실행하세요\n');
    process.exitCode = 1;
    return;
  }
  process.stdout.write(`음력 달 표 · 최신 · ${summary}\n`);
}

main();
