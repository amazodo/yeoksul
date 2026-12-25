/**
 * 해외 시간대 전이 수집 (pnpm reference:collect:timezone-world, T6.4).
 * IANA zone1970.tab(대표 도시 좌표, 사람이 raw/에 내려받음)의 시간대마다 Node 내장 ICU로
 * 1900~2051년 UTC 오프셋이 바뀌는 순간을 찾는다. 방법은 한국 표(collect-timezone.ts)와 같다:
 * 하루 간격으로 보고, 바뀐 날 안에서 초 단위 이분 탐색. 하루에 두 번 바뀌어도 모두 찾는다.
 * 서머타임 보정량: 전이 후 오프셋 − 이듬해 1월 15일·7월 15일 오프셋 중 작은 값(남반구도 맞다), 음수면 0.
 * 한국(KR)은 국내 표(timezone-transitions)를 쓰므로 뺀다.
 */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { datasetDirectory, todayInKorea, updateMeta, writeCsv } from './dataset-writer';

const DATASET_ID = 'timezone-world';
const RAW_FILE = 'raw/zone1970.tab';
const DOMESTIC_COUNTRY = 'KR';
const SCAN_FIRST_YEAR = 1900;
const SCAN_END_YEAR = 2051;
const SCAN_START = Date.UTC(SCAN_FIRST_YEAR, 0, 1);
const SCAN_END = Date.UTC(SCAN_END_YEAR, 0, 1);
const HALF = 2;
const SECOND_MS = 1000;
const DAY_MS = 86_400_000;
/** 표준시를 확인할 날: 이듬해 1월 15일·7월 15일 (남·북반구 겨울) */
const STANDARD_CHECK_DAY = 15;
const JULY = 6;
/** 이름을 읽을 날: 2026-01-15 (지금 쓰는 이름) */
const NAME_YEAR = 2026;
const NAME_DATE = new Date(Date.UTC(NAME_YEAR, 0, STANDARD_CHECK_DAY));
/** 좌표 소수 자릿수 */
const COORDINATE_DIGITS = 4;
const MINUTES_PER_DEGREE = 60;
const SECONDS_PER_DEGREE = 3600;
const SHORT_HASH_LENGTH = 16;

const ZONE_HEADER = [
  'zoneId',
  'countries',
  'latitude',
  'longitude',
  'comment',
  'genericName',
  'initialOffset',
];
const COUNTRY_HEADER = ['code', 'name'];
const TRANSITION_HEADER = ['zoneId', 'utcInstant', 'offsetBefore', 'offsetAfter', 'dstSeconds'];

/** zone1970.tab 한 줄 */
interface ZoneLine {
  readonly countries: readonly string[];
  readonly coordinates: string;
  readonly zoneId: string;
  readonly comment: string;
}

/** 순간(밀리초) → UTC 오프셋(초) */
type OffsetAt = (instant: number) => number;

/** 시간대의 오프셋 함수: 현지 벽시계를 UTC로 읽은 값 − 순간 */
function offsetFunction(zoneId: string): OffsetAt {
  const wallClock = new Intl.DateTimeFormat('en-US', {
    timeZone: zoneId,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  return (instant) => {
    const parts = Object.fromEntries(
      wallClock.formatToParts(new Date(instant)).map((part) => [part.type, Number(part.value)]),
    );
    const { year = 0, month = 1, day = 1, hour = 0, minute = 0, second = 0 } = parts;
    const asUtc = Date.UTC(year, month - 1, day, hour, minute, second);
    return Math.round((asUtc - instant) / SECOND_MS);
  };
}

/** 오프셋이 low의 값에서 바뀌는 첫 순간(초 단위) */
function findTransition(offsetAt: OffsetAt, low: number, high: number): number {
  const before = offsetAt(low);
  let lo = low;
  let hi = high;
  while (hi - lo > SECOND_MS) {
    const middle = lo + Math.floor((hi - lo) / HALF / SECOND_MS) * SECOND_MS;
    if (offsetAt(middle) === before) lo = middle;
    else hi = middle;
  }
  return hi;
}

/** 순간을 'YYYY-MM-DDTHH:MM(:SS)Z'로 (초가 0이면 생략) */
function formatUtc(instant: number): string {
  const match = /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}):(\d{2})/.exec(new Date(instant).toISOString());
  const minutes = match?.[1] ?? '';
  const seconds = match?.[2] ?? '00';
  return seconds === '00' ? `${minutes}Z` : `${minutes}:${seconds}Z`;
}

/** 서머타임 보정량(초): 전이 후 오프셋 − 이듬해 겨울(1월·7월 중 작은 오프셋) */
function dstSecondsOf(offsetAt: OffsetAt, instant: number, after: number): number {
  const nextYear = new Date(instant).getUTCFullYear() + 1;
  const standard = Math.min(
    offsetAt(Date.UTC(nextYear, 0, STANDARD_CHECK_DAY)),
    offsetAt(Date.UTC(nextYear, JULY, STANDARD_CHECK_DAY)),
  );
  return Math.max(0, after - standard);
}

/** 하루 [from, to] 안의 전이를 모두 찾는다 (하루에 두 번 바뀌는 경우 포함) */
function transitionsWithin(zoneId: string, offsetAt: OffsetAt, from: number, to: number) {
  const rows: string[][] = [];
  let cursor = from;
  while (offsetAt(cursor) !== offsetAt(to)) {
    const instant = findTransition(offsetAt, cursor, to);
    const before = offsetAt(cursor);
    const after = offsetAt(instant);
    const dst = dstSecondsOf(offsetAt, instant, after);
    rows.push([zoneId, formatUtc(instant), String(before), String(after), String(dst)]);
    cursor = instant;
  }
  return rows;
}

/** 시간대 하나의 검사 구간 전체 전이 */
function zoneTransitions(zoneId: string): string[][] {
  const offsetAt = offsetFunction(zoneId);
  const rows: string[][] = [];
  let previous = offsetAt(SCAN_START);
  for (let day = SCAN_START + DAY_MS; day <= SCAN_END; day += DAY_MS) {
    const current = offsetAt(day);
    if (current === previous) continue;
    rows.push(...transitionsWithin(zoneId, offsetAt, day - DAY_MS, day));
    previous = current;
  }
  return rows;
}

/** CSV에 쓸 수 없는 쉼표·따옴표를 바꾼다 */
function csvSafe(text: string): string {
  return text.replace(/,/g, ';').replace(/"/g, "'");
}

/** zone1970.tab을 읽는다 (주석 줄 제외, 한국만 덮는 시간대는 뺀다) */
function readZoneLines(path: string): ZoneLine[] {
  return readFileSync(path, 'utf8')
    .split('\n')
    .filter((line) => line.trim() !== '' && !line.startsWith('#'))
    .map((line) => {
      const [codes = '', coordinates = '', zoneId = '', comment = ''] = line.split('\t');
      const countries = codes.split(',').filter((code) => code !== DOMESTIC_COUNTRY);
      return { countries, coordinates, zoneId, comment: comment.trim() };
    })
    .filter((zone) => zone.countries.length > 0);
}

/** ISO 6709 도·분(·초) 한 조각 → 십진 도 */
function degreesOf(sign: string, degrees: string, minutes: string, seconds = '0'): number {
  const value =
    Number(degrees) + Number(minutes) / MINUTES_PER_DEGREE + Number(seconds) / SECONDS_PER_DEGREE;
  return sign === '-' ? -value : value;
}

/** ISO 6709 좌표(±DDMM±DDDMM 또는 ±DDMMSS±DDDMMSS) → [위도, 경도] 문자열 */
function coordinatesOf(text: string): [string, string] {
  const match = /^([+-])(\d{2})(\d{2})(\d{2})?([+-])(\d{3})(\d{2})(\d{2})?$/.exec(text);
  if (match === null) throw new Error(`좌표를 읽을 수 없습니다: ${text}`);
  const [, latSign = '+', latDeg = '', latMin = '', latSec, lonSign = '+', lonDeg = ''] = match;
  const [lonMin = '', lonSec] = [match[7], match[8]];
  const latitude = degreesOf(latSign, latDeg, latMin, latSec);
  const longitude = degreesOf(lonSign, lonDeg, lonMin, lonSec);
  return [latitude.toFixed(COORDINATE_DIGITS), longitude.toFixed(COORDINATE_DIGITS)];
}

/** 시간대의 한국어 일반 이름 (예: 미 동부 시간) */
function genericNameOf(zoneId: string): string {
  const format = new Intl.DateTimeFormat('ko', { timeZone: zoneId, timeZoneName: 'longGeneric' });
  const part = format.formatToParts(NAME_DATE).find((item) => item.type === 'timeZoneName');
  return csvSafe(part?.value ?? zoneId);
}

/** 시간대 목록 행 */
function zoneRow(zone: ZoneLine): string[] {
  const [latitude, longitude] = coordinatesOf(zone.coordinates);
  const initial = offsetFunction(zone.zoneId)(SCAN_START);
  return [
    zone.zoneId,
    zone.countries.join(' '),
    latitude,
    longitude,
    csvSafe(zone.comment),
    genericNameOf(zone.zoneId),
    String(initial),
  ];
}

/** 나라 목록 행 (코드 순, 이름은 ICU 한국어 지역 이름) */
function countryRows(zones: readonly ZoneLine[]): string[][] {
  const names = new Intl.DisplayNames(['ko'], { type: 'region' });
  const codes = [...new Set(zones.flatMap((zone) => zone.countries))].sort();
  return codes.map((code) => [code, csvSafe(names.of(code) ?? code)]);
}

/** 명령 진입점 */
function main(): void {
  const directory = datasetDirectory(DATASET_ID);
  const rawPath = join(directory, RAW_FILE);
  const raw = readFileSync(rawPath);
  const zones = readZoneLines(rawPath);
  const transitions = zones.flatMap((zone) => zoneTransitions(zone.zoneId));
  writeCsv(join(directory, 'zones.csv'), ZONE_HEADER, zones.map(zoneRow));
  writeCsv(join(directory, 'countries.csv'), COUNTRY_HEADER, countryRows(zones));
  writeCsv(join(directory, 'transitions.csv'), TRANSITION_HEADER, transitions);
  const versions = `tzdata ${process.versions.tz ?? '?'} (Node ${process.version} 내장 ICU ${process.versions.icu ?? '?'})`;
  const digest = createHash('sha256').update(raw).digest('hex').slice(0, SHORT_HASH_LENGTH);
  updateMeta(DATASET_ID, {
    collectedAt: todayInKorea(),
    coverage: `zone1970.tab 시간대 ${String(zones.length)}개(한국 제외)의 1900-01-01 ~ 2051-01-01 전이 ${String(transitions.length)}건`,
    note: `${versions}에서 계산. 대표 도시 좌표·나라: ${RAW_FILE} (${String(raw.length)}바이트, sha256 ${digest}…).`,
  });
  process.stdout.write(
    `시간대 ${String(zones.length)}개, 전이 ${String(transitions.length)}건 → ${DATASET_ID}/ (${versions})\n`,
  );
}

main();
