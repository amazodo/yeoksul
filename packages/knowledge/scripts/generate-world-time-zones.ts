/**
 * 해외 시간대 목록·전이 표 생성 (T6.4).
 *   pnpm timezone:generate   표를 다시 만들어 packages/engine/src/generated/world-time-zones.ts에 쓴다
 *   pnpm timezone:check      다시 만든 결과가 기존 파일과 같은지 확인한다 (다르면 종료 코드 1)
 * 원본: data/reference/timezone-world/{zones,countries,transitions}.csv (zone1970.tab + tzdata, T6.4 수집).
 * 시간대마다 전이가 시간 순서이고 오프셋이 이어지는지, 나라 코드가 나라 목록에 있는지 확인한다.
 * 전이는 앞 전이와의 초 차이(36진수) + 오프셋 목록 번호(36진수 한 글자)로 줄여 쓴다.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { REPO_ROOT, toDisplayPath } from './cli-common';

const DATASET_DIR = join(REPO_ROOT, 'data/reference/timezone-world');
const META_FILE = 'meta.yaml';
const OUTPUT = join(REPO_ROOT, 'packages/engine/src/generated/world-time-zones.ts');
const MS_PER_SECOND = 1000;
const SHORT_HASH_LENGTH = 16;
const RADIX = 36;
const WRITE_FLAG = '--write';
const CSV_NAMES = ['zones.csv', 'countries.csv', 'transitions.csv'] as const;

/** 전이 한 건 */
interface Transition {
  readonly utcSeconds: number;
  readonly before: number;
  readonly after: number;
  readonly dst: number;
}

/** 시간대 한 줄 (zones.csv) */
interface ZoneRow {
  readonly id: string;
  readonly countries: readonly string[];
  readonly latitude: number;
  readonly longitude: number;
  readonly comment: string;
  readonly genericName: string;
  readonly initialOffset: number;
}

/** CSV 본문 줄의 칸들 (헤더 제외) */
function csvRows(csv: string): string[][] {
  const [, ...lines] = csv.trim().split('\n');
  return lines.map((line) => line.split(','));
}

/** zones.csv를 읽는다 */
function readZones(csv: string): ZoneRow[] {
  return csvRows(csv).map(
    ([id = '', countries = '', lat, lon, comment = '', name = '', initial]) => ({
      id,
      countries: countries.split(' '),
      latitude: Number(lat),
      longitude: Number(lon),
      comment,
      genericName: name,
      initialOffset: Number(initial),
    }),
  );
}

/** transitions.csv를 시간대별로 묶는다 */
function readTransitions(csv: string): Map<string, Transition[]> {
  const byZone = new Map<string, Transition[]>();
  for (const [zoneId = '', instant = '', before, after, dst] of csvRows(csv)) {
    const epochMs = Date.parse(instant);
    if (Number.isNaN(epochMs)) throw new Error(`전이 순간을 읽을 수 없습니다: ${instant}`);
    const list = byZone.get(zoneId) ?? [];
    const transition = { utcSeconds: epochMs / MS_PER_SECOND, dst: Number(dst) };
    list.push({ ...transition, before: Number(before), after: Number(after) });
    byZone.set(zoneId, list);
  }
  return byZone;
}

/** 시간대 하나의 전이가 시간 순서이고 오프셋이 이어지는지 확인한다 */
function validateZone(zone: ZoneRow, transitions: readonly Transition[]): void {
  let previous = { utcSeconds: Number.NEGATIVE_INFINITY, after: zone.initialOffset };
  for (const transition of transitions) {
    if (transition.utcSeconds <= previous.utcSeconds)
      throw new Error(`${zone.id}: 전이 순서가 잘못되었습니다 (${String(transition.utcSeconds)})`);
    if (transition.before !== previous.after)
      throw new Error(`${zone.id}: 오프셋이 이어지지 않습니다 (${String(transition.utcSeconds)})`);
    previous = transition;
  }
}

/** 전이를 줄여 쓴다: [오프셋 목록, 전이 문자열] */
function encodeTransitions(zoneId: string, transitions: readonly Transition[]): [string, string] {
  const pairs: string[] = [];
  let previous = 0;
  const tokens = transitions.map((transition) => {
    const pair = `${String(transition.after)}:${String(transition.dst)}`;
    if (!pairs.includes(pair)) pairs.push(pair);
    const index = pairs.indexOf(pair);
    if (index >= RADIX) throw new Error(`${zoneId}: 오프셋 종류가 ${String(RADIX)}개를 넘습니다`);
    const delta = transition.utcSeconds - previous;
    previous = transition.utcSeconds;
    return `${delta.toString(RADIX)}${index.toString(RADIX)}`;
  });
  return [pairs.join(' '), tokens.join(' ')];
}

/** 시간대 한 줄을 생성 파일의 튜플로 */
function renderZone(zone: ZoneRow, transitions: readonly Transition[]): string {
  const [offsets, encoded] = encodeTransitions(zone.id, transitions);
  const cells = [
    `'${zone.id}'`,
    `'${zone.countries.join(' ')}'`,
    String(zone.latitude),
    String(zone.longitude),
    `'${zone.comment.replace(/'/g, "\\'")}'`,
    `'${zone.genericName}'`,
    String(zone.initialOffset),
    `'${offsets}'`,
    `'${encoded}'`,
  ];
  return `  [${cells.join(', ')}],`;
}

/** 나라 목록 (한국어 이름 순) */
function renderCountries(csv: string, zones: readonly ZoneRow[]): string[] {
  const countries = csvRows(csv).map(([code = '', name = '']) => ({ code, name }));
  const known = new Set(countries.map((country) => country.code));
  const missing = zones.flatMap((zone) => zone.countries).find((code) => !known.has(code));
  if (missing !== undefined) throw new Error(`나라 목록에 없는 코드입니다: ${missing}`);
  return countries
    .sort((a, b) => a.name.localeCompare(b.name, 'ko') || a.code.localeCompare(b.code))
    .map((country) => `  ['${country.code}', '${country.name}'],`);
}

/** meta.yaml 비고에서 tzdata 버전 (예: 2026b) */
function tzdataVersion(meta: string): string {
  const version = /tzdata (\d{4}[a-z])/.exec(meta)?.[1];
  if (version === undefined) throw new Error('meta.yaml에서 tzdata 버전을 찾지 못했습니다');
  return version;
}

/** 생성 파일의 머리 */
function header(csvs: readonly string[], version: string, zoneCount: number, total: number) {
  const digest = createHash('sha256').update(csvs.join('')).digest('hex');
  return [
    '// 자동 생성 파일 — 직접 수정하지 마세요. 다시 생성: pnpm timezone:generate (T6.4)',
    `// 원본: data/reference/timezone-world/{zones,countries,transitions}.csv (tzdata ${version}, 시간대 ${String(zoneCount)}개, 전이 ${String(total)}건, sha256 ${digest.slice(0, SHORT_HASH_LENGTH)}…)`,
    "import type { WorldZoneRecord } from '../types/time-zone';",
    '',
    `export const WORLD_TZDATA_VERSION = '${version}';`,
    '',
  ];
}

/** 생성 파일 내용 */
function render(csvs: readonly [string, string, string], version: string): string {
  const [zonesCsv, countriesCsv, transitionsCsv] = csvs;
  const zones = readZones(zonesCsv);
  const byZone = readTransitions(transitionsCsv);
  const unknown = [...byZone.keys()].find((id) => !zones.some((zone) => zone.id === id));
  if (unknown !== undefined) throw new Error(`시간대 목록에 없는 전이입니다: ${unknown}`);
  const zoneLines = zones.map((zone) => {
    const transitions = byZone.get(zone.id) ?? [];
    validateZone(zone, transitions);
    return renderZone(zone, transitions);
  });
  const total = [...byZone.values()].reduce((sum, list) => sum + list.length, 0);
  return [
    ...header(csvs, version, zones.length, total),
    '/** 나라 [ISO 3166 코드, 한국어 이름] (한국어 이름 순, 한국 제외) */',
    'export const WORLD_COUNTRIES: readonly (readonly [string, string])[] = [',
    ...renderCountries(countriesCsv, zones),
    '];',
    '',
    '/** 해외 시간대 (zone1970.tab 순서). 칸 설명은 WorldZoneRecord */',
    'export const WORLD_ZONES: readonly WorldZoneRecord[] = [',
    ...zoneLines,
    '];',
    '',
  ].join('\n');
}

/** 명령 진입점 */
function main(): void {
  const read = (name: string) =>
    readFileSync(join(DATASET_DIR, name), 'utf8').replace(/\r\n/g, '\n');
  const [zones, countries, transitions] = CSV_NAMES.map(read);
  const csvs = [zones ?? '', countries ?? '', transitions ?? ''] as const;
  const rendered = render(csvs, tzdataVersion(read(META_FILE)));
  const current = existsSync(OUTPUT) ? readFileSync(OUTPUT, 'utf8').replace(/\r\n/g, '\n') : '';
  if (process.argv.includes(WRITE_FLAG)) {
    writeFileSync(OUTPUT, rendered, 'utf8');
    process.stdout.write(`생성: ${toDisplayPath(OUTPUT)}\n`);
    return;
  }
  if (current !== rendered) {
    process.stderr.write('해외 시간대 표가 최신이 아닙니다. pnpm timezone:generate를 실행하세요\n');
    process.exitCode = 1;
    return;
  }
  process.stdout.write('해외 시간대 표 · 최신\n');
}

main();
