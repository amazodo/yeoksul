/**
 * KASI 24절기 절입 시각 수집 (pnpm reference:collect:solar-terms, T1.2(b)).
 * 공공데이터포털 특일 정보 get24DivisionsInfo를 연 단위로 요청해 solar-terms.csv를 쓴다.
 *   인자: --from=1900 --to=2150 (기본값). 자료가 없는 연도는 건너뛰고 범위 설명에 남긴다.
 * kst는 끝의 공백을 지우고 locdate와 합쳐 'YYYY-MM-DDTHH:MM'(출처가 준 한국 시각 그대로)으로 쓴다.
 * sunLongitude는 많은 해에 비어 있으므로 빈 값은 빈 칸으로 둔다 (0으로 바꾸지 않는다).
 */
import { join } from 'node:path';

import { datasetDirectory, todayInKorea, updateMeta, writeCsv } from './dataset-writer';
import { fetchApi, readServiceKey, type ApiItem } from './kasi-client';

const DATASET_ID = 'kasi-solar-terms';
const API_PATH = 'SpcdeInfoService/get24DivisionsInfo';
const DEFAULT_FIRST_YEAR = 1900;
const DEFAULT_LAST_YEAR = 2150;
const TERMS_PER_YEAR = 24;
const ROWS_PER_REQUEST = '50';
const HEADER = ['termName', 'sunLongitude', 'kstLocal'];

/** '--name=값' 인자를 읽는다 */
function argument(name: string): string | undefined {
  const prefix = `--${name}=`;
  return process.argv.find((item) => item.startsWith(prefix))?.slice(prefix.length);
}

/** 응답 항목 하나를 CSV 행으로 (locdate YYYYMMDD + kst HHMM → YYYY-MM-DDTHH:MM) */
function toRow(item: ApiItem): string[] {
  const locdate = item.locdate ?? '';
  const kst = (item.kst ?? '').trim();
  const date = /^(\d{4})(\d{2})(\d{2})$/.exec(locdate);
  const time = /^(\d{2})(\d{2})$/.exec(kst);
  if (date === null || time === null) {
    throw new Error(`절기 날짜·시각을 읽을 수 없습니다: '${locdate}' '${kst}'`);
  }
  const [, year, month, day] = date;
  const [, hour, minute] = time;
  const kstLocal = `${year ?? ''}-${month ?? ''}-${day ?? ''}T${hour ?? ''}:${minute ?? ''}`;
  const longitude = item.sunLongitude ?? '';
  return [item.dateName ?? '', longitude === '' ? '' : String(Number(longitude)), kstLocal];
}

/** 연속된 연도 묶음을 '1900~1950, 1960' 같은 글로 */
function describeYears(years: readonly number[]): string {
  const ranges: [number, number][] = [];
  for (const year of years) {
    const lastRange = ranges.at(-1);
    if (lastRange?.[1] === year - 1) lastRange[1] = year;
    else ranges.push([year, year]);
  }
  return ranges.map(([a, b]) => (a === b ? String(a) : `${String(a)}~${String(b)}`)).join(', ');
}

/** 한 해 치를 요청한다. 자료가 없으면 빈 배열, 24개가 아니면 예외 */
async function collectYear(key: string, year: number): Promise<string[][]> {
  const params = { solYear: String(year), numOfRows: ROWS_PER_REQUEST };
  const page = await fetchApi(key, API_PATH, params);
  if (page.items.length === 0) return [];
  if (page.items.length !== TERMS_PER_YEAR) {
    throw new Error(`${String(year)}년 절기가 ${String(page.items.length)}개입니다 (기대 24개)`);
  }
  return page.items.map(toRow);
}

/** 명령 진입점 */
async function main(): Promise<void> {
  const key = readServiceKey();
  const first = Number(argument('from') ?? DEFAULT_FIRST_YEAR);
  const last = Number(argument('to') ?? DEFAULT_LAST_YEAR);
  const rows: string[][] = [];
  const yearsWithData: number[] = [];
  for (let year = first; year <= last; year += 1) {
    const yearRows = await collectYear(key, year);
    if (yearRows.length > 0) yearsWithData.push(year);
    rows.push(...yearRows);
    process.stdout.write(`${String(year)}: ${String(yearRows.length)}개\n`);
  }
  rows.sort((a, b) => (a[2] ?? '').localeCompare(b[2] ?? ''));
  writeCsv(join(datasetDirectory(DATASET_ID), 'solar-terms.csv'), HEADER, rows);
  const coverage = `${describeYears(yearsWithData)}년 (요청 ${String(first)}~${String(last)}년 중 자료가 있는 연도, ${String(rows.length)}개)`;
  updateMeta(DATASET_ID, { collectedAt: todayInKorea(), coverage });
}

await main();
