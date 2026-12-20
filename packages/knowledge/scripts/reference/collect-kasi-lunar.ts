/**
 * KASI 음양력·일진 수집 (pnpm reference:collect:lunar, T1.2(a)).
 * 공공데이터포털 음양력 정보 getLunCalInfo를 월 단위로 요청해 연도별 days.<연도>.csv를 쓴다.
 *   인자: --from=1908 --to=2050 (기본값), --skip-existing (이미 있는 연도 건너뜀)
 * 세차(lunSecha)·월건(lunWolgeon)은 저장하지 않는다 (data/reference/README.md 4.1).
 */
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

import { BRANCHES, STEMS } from '../../src/schema/constants';
import { datasetDirectory, todayInKorea, updateMeta, writeCsv } from './dataset-writer';
import { fetchApi, readServiceKey, type ApiItem } from './kasi-client';

const DATASET_ID = 'kasi-lunar';
const API_PATH = 'LrsrCldInfoService/getLunCalInfo';
const DEFAULT_FIRST_YEAR = 1908;
const DEFAULT_LAST_YEAR = 2050;
const MONTHS_PER_YEAR = 12;
const ROWS_PER_REQUEST = '40';
const LEAP_MONTH_MARK = '윤';
const SEXAGENARY_CYCLE_LENGTH = 60;
const DATE_PART_WIDTH = 2;
const HEADER = [
  'solarDate',
  'lunarYear',
  'lunarMonth',
  'lunarDay',
  'leapMonth',
  'dayGanji',
  'julianDay',
];

/** 육십갑자 60개 */
const SEXAGENARY = new Set(
  Array.from(
    { length: SEXAGENARY_CYCLE_LENGTH },
    (_, index) => `${STEMS[index % STEMS.length] ?? ''}${BRANCHES[index % BRANCHES.length] ?? ''}`,
  ),
);

/** '--name=값' 인자를 읽는다 */
function argument(name: string): string | undefined {
  const prefix = `--${name}=`;
  return process.argv.find((item) => item.startsWith(prefix))?.slice(prefix.length);
}

/** 두 자리 숫자 문자열 */
function pad2(value: number | string): string {
  return String(value).padStart(DATE_PART_WIDTH, '0');
}

/** 그레고리력 한 달의 날 수 */
function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/** 일진 문자열(예: '갑자(甲子)')에서 한자 간지를 꺼낸다 */
function ganjiOf(iljin: string): string {
  const ganji = /\((.{2})\)/u.exec(iljin)?.[1] ?? '';
  if (!SEXAGENARY.has(ganji)) throw new Error(`일진을 읽을 수 없습니다: '${iljin}'`);
  return ganji;
}

/** 응답 항목 하나를 CSV 행으로 */
function toRow(item: ApiItem): string[] {
  const field = (name: string): string => {
    const value = item[name];
    if (value === undefined || value === '') throw new Error(`응답에 ${name}이 없습니다`);
    return value;
  };
  const solarDate = `${field('solYear')}-${pad2(field('solMonth'))}-${pad2(field('solDay'))}`;
  return [
    solarDate,
    String(Number(field('lunYear'))),
    String(Number(field('lunMonth'))),
    String(Number(field('lunDay'))),
    String(field('lunLeapmonth') === LEAP_MONTH_MARK),
    ganjiOf(field('lunIljin')),
    String(Number(field('solJd'))),
  ];
}

/** 한 해 치를 요청해 날짜 순서의 행으로 돌려준다 (달마다 날 수를 확인) */
async function collectYear(key: string, year: number): Promise<string[][]> {
  const rows: string[][] = [];
  for (let month = 1; month <= MONTHS_PER_YEAR; month += 1) {
    const params = { solYear: String(year), solMonth: pad2(month), numOfRows: ROWS_PER_REQUEST };
    const page = await fetchApi(key, API_PATH, params);
    const expected = daysInMonth(year, month);
    if (page.items.length !== expected) {
      throw new Error(
        `${String(year)}-${pad2(month)}: ${String(page.items.length)}일 (기대 ${String(expected)}일)`,
      );
    }
    rows.push(...page.items.map(toRow));
  }
  return rows.sort((a, b) => (a[0] ?? '').localeCompare(b[0] ?? ''));
}

/** 폴더에 있는 연도 파일로 범위 설명을 만든다 */
function describeCoverage(directory: string): string {
  const years = readdirSync(directory)
    .map((name) => /^days\.(\d{4})\.csv$/.exec(name)?.[1])
    .filter((year): year is string => year !== undefined)
    .map(Number)
    .sort((a, b) => a - b);
  const first = years[0] ?? 0;
  const last = years.at(-1) ?? 0;
  const contiguous = years.length === last - first + 1;
  const range = `${String(first)}-01-01 ~ ${String(last)}-12-31 양력 날짜`;
  return contiguous
    ? `${range} (${String(years.length)}개 연도)`
    : `${range} 중 ${years.join('·')}년`;
}

/** 명령 진입점 */
async function main(): Promise<void> {
  const key = readServiceKey();
  const first = Number(argument('from') ?? DEFAULT_FIRST_YEAR);
  const last = Number(argument('to') ?? DEFAULT_LAST_YEAR);
  const skipExisting = process.argv.includes('--skip-existing');
  const directory = datasetDirectory(DATASET_ID);
  for (let year = first; year <= last; year += 1) {
    const path = join(directory, `days.${String(year)}.csv`);
    if (skipExisting && existsSync(path)) continue;
    const rows = await collectYear(key, year);
    writeCsv(path, HEADER, rows);
    process.stdout.write(`${String(year)}: ${String(rows.length)}일\n`);
  }
  updateMeta(DATASET_ID, { collectedAt: todayInKorea(), coverage: describeCoverage(directory) });
}

await main();
