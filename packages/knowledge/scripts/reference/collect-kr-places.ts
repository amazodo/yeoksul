/**
 * 국내 시·도·시·군·구 대표 좌표 수집 (pnpm reference:collect:places, T1.7).
 * 기상청 동네예보 지점 좌표 xlsx(DV-D30)를 data/reference/kr-places/raw/에 둔 뒤 실행한다.
 * 인자로 xlsx 경로를 주지 않으면 raw/ 안의 xlsx 하나를 쓴다.
 * 읍면동 행은 빼고, 십진 경위도를 도·분·초 열과 대조한 뒤 places.csv로 쓴다.
 */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';

import { datasetDirectory, todayInKorea, updateMeta, writeCsv } from './dataset-writer';
import { readFirstSheet, type SheetRow } from './xlsx-reader';

const DATASET_ID = 'kr-places';
const HEADER = ['code', 'province', 'district', 'longitude', 'latitude', 'updatedOn'];
const COORDINATE_DIGITS = 6;
const SHORT_HASH_LENGTH = 16;
const MINUTES_PER_DEGREE = 60;
const SECONDS_PER_DEGREE = 3600;

/** 십진 값과 도·분·초로 다시 계산한 값의 허용 차이 (도) */
const DMS_TOLERANCE = 0.00001;

/** 국내 좌표 범위 (도): 이 밖이면 잘못 읽은 값으로 본다 */
const MIN_LONGITUDE = 124;
const MAX_LONGITUDE = 132;
const MIN_LATITUDE = 33;
const MAX_LATITUDE = 39;
const LONGITUDE_RANGE = [MIN_LONGITUDE, MAX_LONGITUDE] as const;
const LATITUDE_RANGE = [MIN_LATITUDE, MAX_LATITUDE] as const;

/** 행정구역코드 자릿수 */
const CODE_LENGTH = 10;

/** 원본 열 이름 (1행 헤더) */
const SOURCE_COLUMNS = {
  code: '행정구역코드',
  province: '1단계',
  district: '2단계',
  town: '3단계',
  longitudeDegrees: '경도(시)',
  longitudeMinutes: '경도(분)',
  longitudeSeconds: '경도(초)',
  latitudeDegrees: '위도(시)',
  latitudeMinutes: '위도(분)',
  latitudeSeconds: '위도(초)',
  longitude: '경도(초/100)',
  latitude: '위도(초/100)',
  updatedOn: '위치업데이트',
} as const;

type SourceColumn = keyof typeof SOURCE_COLUMNS;

/** 열 이름으로 값을 읽는 행 */
type NamedRow = Readonly<Record<SourceColumn, string>>;

/** 헤더 행에서 원본 열 이름 → 열 문자 */
function columnLetters(header: SheetRow): Record<SourceColumn, string> {
  const byTitle = new Map(Object.entries(header).map(([letter, title]) => [title.trim(), letter]));
  const entries = Object.entries(SOURCE_COLUMNS).map(([key, title]) => {
    const letter = byTitle.get(title);
    if (letter === undefined) throw new Error(`원본에 '${title}' 열이 없습니다`);
    return [key, letter];
  });
  return Object.fromEntries(entries) as Record<SourceColumn, string>;
}

/** 시트 행을 열 이름으로 읽는다 */
function namedRows(rows: readonly SheetRow[]): NamedRow[] {
  const [header, ...body] = rows;
  if (header === undefined) throw new Error('시트가 비었습니다');
  const letters = columnLetters(header);
  return body.map((row) => {
    const entries = Object.entries(letters).map(([key, letter]) => [key, row[letter] ?? '']);
    return Object.fromEntries(entries) as NamedRow;
  });
}

/** 도·분·초 → 도 */
function fromDms(degrees: string, minutes: string, seconds: string): number {
  return (
    Number(degrees) + Number(minutes) / MINUTES_PER_DEGREE + Number(seconds) / SECONDS_PER_DEGREE
  );
}

/** 십진 좌표를 검사하고 소수 여섯째 자리 문자열로 */
function coordinate(
  decimal: string,
  dms: number,
  range: readonly [number, number],
  label: string,
): string {
  const value = Number(decimal);
  if (!Number.isFinite(value) || value < range[0] || value > range[1])
    throw new Error(`${label} 값이 국내 범위 밖입니다: ${decimal}`);
  if (Math.abs(value - dms) > DMS_TOLERANCE)
    throw new Error(
      `${label} 십진 값과 도·분·초가 다릅니다: ${decimal} / ${dms.toFixed(COORDINATE_DIGITS)}`,
    );
  return value.toFixed(COORDINATE_DIGITS);
}

/** 2단계 이름: 구가 있는 시는 시와 구 사이를 띄운다 (수원시장안구 → 수원시 장안구) */
function districtName(raw: string): string {
  const match = /^(.+시)(.+구)$/.exec(raw);
  return match === null ? raw : `${match[1] ?? ''} ${match[2] ?? ''}`;
}

/** YYYYMMDD → YYYY-MM-DD (빈 값은 그대로) */
function isoDate(raw: string): string {
  if (raw === '') return '';
  const match = /^(\d{4})(\d{2})(\d{2})$/.exec(raw);
  if (match === null) throw new Error(`위치 업데이트 날짜를 읽을 수 없습니다: ${raw}`);
  return `${match[1] ?? ''}-${match[2] ?? ''}-${match[3] ?? ''}`;
}

/** 수집 결과 */
interface Collected {
  rows: string[][];
  skipped: string[];
}

/** 원본 한 행을 CSV 행으로 (빼는 행은 이유 문자열) */
function placeRow(row: NamedRow): string[] | string {
  const name = `${row.province} ${row.district}`.trim();
  if (Number(row.longitude) === 0 && Number(row.latitude) === 0) return `${name}(경위도 0)`;
  if (row.district === row.province) return `${name}(시·도 이름 반복)`;
  if (!new RegExp(`^\\d{${String(CODE_LENGTH)}}$`).test(row.code))
    throw new Error(`행정구역코드 형식 오류: ${row.code}`);
  const longitude = fromDms(row.longitudeDegrees, row.longitudeMinutes, row.longitudeSeconds);
  const latitude = fromDms(row.latitudeDegrees, row.latitudeMinutes, row.latitudeSeconds);
  return [
    row.code,
    row.province,
    districtName(row.district),
    coordinate(row.longitude, longitude, LONGITUDE_RANGE, `${name} 경도`),
    coordinate(row.latitude, latitude, LATITUDE_RANGE, `${name} 위도`),
    isoDate(row.updatedOn),
  ];
}

/** 시·도와 시·군·구 행만 모은다 */
function collectPlaces(rows: readonly NamedRow[]): Collected {
  const collected: Collected = { rows: [], skipped: [] };
  const codes = new Set<string>();
  for (const row of rows.filter((candidate) => candidate.town === '')) {
    const result = placeRow(row);
    if (typeof result === 'string') {
      collected.skipped.push(result);
      continue;
    }
    if (codes.has(row.code)) throw new Error(`행정구역코드가 겹칩니다: ${row.code}`);
    codes.add(row.code);
    collected.rows.push(result);
  }
  return collected;
}

/** 원본 xlsx 경로: 인자 또는 raw/ 안의 xlsx 하나 */
function sourcePath(): string {
  const argument = process.argv[2];
  if (argument !== undefined) return argument;
  const rawDirectory = join(datasetDirectory(DATASET_ID), 'raw');
  const candidates = readdirSync(rawDirectory).filter((name) => name.endsWith('.xlsx'));
  const [only] = candidates;
  if (only === undefined || candidates.length > 1)
    throw new Error(`raw/에 xlsx가 하나만 있어야 합니다 (현재 ${String(candidates.length)}개)`);
  return join(rawDirectory, only);
}

/** 명령 진입점 */
function main(): void {
  const path = sourcePath();
  const xlsx = readFileSync(path);
  const digest = createHash('sha256').update(xlsx).digest('hex');
  const { rows, skipped } = collectPlaces(namedRows(readFirstSheet(xlsx)));
  writeCsv(join(datasetDirectory(DATASET_ID), 'places.csv'), HEADER, rows);
  const provinces = rows.filter((row) => row[2] === '').length;
  updateMeta(DATASET_ID, {
    collectedAt: todayInKorea(),
    coverage: `시·도 ${String(provinces)}곳, 시·군·구 ${String(rows.length - provinces)}곳 (원본 시·도·시·군·구 행 중 뺀 행: ${skipped.join(', ')})`,
    note: `원본 ${basename(path)} (sha256 ${digest}). 원본은 raw/에 두고 커밋하지 않는다.`,
  });
  process.stdout.write(
    `${String(rows.length)}곳 → ${DATASET_ID}/places.csv (원본 sha256 ${digest.slice(0, SHORT_HASH_LENGTH)}…)\n`,
  );
}

main();
