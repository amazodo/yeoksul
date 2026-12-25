/**
 * 해외 출생지의 나라 → 시간대 목록과 시간대 전이 표 (FR-IN-05, T6.4).
 * 첫 화면 묶음에 넣지 않으려고 엔진 진입점(index)에서 내보내지 않고 '@yeoksul/engine/world-time-zones'로 따로 불러온다.
 * 고른 시간대가 요청에 드러나지 않게 모든 시간대를 한 묶음으로 둔다 (NFR-PRIV-01).
 */
import { WORLD_COUNTRIES, WORLD_TZDATA_VERSION, WORLD_ZONES } from './generated/world-time-zones';
import { standardOffsetSecondsAt } from './time/timezone';
import type { TimeZoneTable, WorldZoneRecord } from './types/time-zone';

/** 해외 시간대 근거: IANA tz database zone1970.tab과 전 세계 시간대 */
const WORLD_SOURCES = ['DV-D51'] as const;
const RADIX = 36;
/** 지금 표준시를 볼 날: 2026-01-15 (목록에 'UTC−05:00'처럼 보여 줄 값) */
const CURRENT_YEAR = 2026;
const CHECK_DAY = 15;
const CURRENT_STANDARD_INSTANT = { epochMilliseconds: Date.UTC(CURRENT_YEAR, 0, CHECK_DAY) };

export { WORLD_TZDATA_VERSION };

/** 나라 */
export interface WorldCountry {
  /** ISO 3166 두 글자 코드 */
  readonly code: string;
  /** 한국어 이름 (ICU) */
  readonly name: string;
}

/** 해외 시간대 하나 (대표 도시 기준) */
export interface WorldZone {
  /** IANA 시간대 이름 (예: America/New_York) */
  readonly id: string;
  /** 이 시간대를 쓰는 나라 코드 (첫 코드가 대표 도시의 나라) */
  readonly countries: readonly string[];
  /** 대표 도시 이름 (영어, 예: New York) */
  readonly city: string;
  readonly latitude: number;
  /** 대표 도시 경도 (동경 +, 서경 −). 진태양시 기본값 */
  readonly longitude: number;
  /** 나라 안 여러 시간대를 가르는 설명 (영어, 없으면 빈 문자열) */
  readonly comment: string;
  /** 한국어 일반 이름 (예: 미 동부 시간) */
  readonly genericName: string;
}

/** 생성 표의 한 줄 → 시간대 */
function zoneOf(record: WorldZoneRecord): WorldZone {
  const [id, countries, latitude, longitude, comment, genericName] = record;
  const city = (id.split('/').at(-1) ?? id).replace(/_/g, ' ');
  return { id, countries: countries.split(' '), city, latitude, longitude, comment, genericName };
}

const ZONES: readonly WorldZone[] = WORLD_ZONES.map(zoneOf);
const COUNTRIES: readonly WorldCountry[] = WORLD_COUNTRIES.map(([code, name]) => ({ code, name }));

/** 나라 목록 (한국어 이름 순, 한국 제외) */
export function worldCountries(): readonly WorldCountry[] {
  return COUNTRIES;
}

/** 나라 코드로 나라를 찾는다 */
export function findWorldCountry(code: string): WorldCountry | undefined {
  return COUNTRIES.find((country) => country.code === code);
}

/** 나라의 시간대 목록 (zone1970.tab 순서: 인구가 많은 곳 먼저) */
export function worldZonesOf(countryCode: string): readonly WorldZone[] {
  return ZONES.filter((zone) => zone.countries.includes(countryCode));
}

/** 시간대 이름으로 시간대를 찾는다 */
export function findWorldZone(id: string): WorldZone | undefined {
  return ZONES.find((zone) => zone.id === id);
}

/** 줄여 쓴 전이를 푼다: 앞 전이와의 초 차이(36진수) + 오프셋 목록 번호(끝 한 글자) */
function decodeTransitions(offsets: string, encoded: string): [number, number, number][] {
  const pairs = offsets === '' ? [] : offsets.split(' ').map((pair) => pair.split(':').map(Number));
  let utcSeconds = 0;
  return (encoded === '' ? [] : encoded.split(' ')).map((token) => {
    utcSeconds += parseInt(token.slice(0, -1), RADIX);
    const [offset = 0, dst = 0] = pairs[parseInt(token.slice(-1), RADIX)] ?? [];
    return [utcSeconds, offset, dst];
  });
}

/** 시간대마다 한 번 푼 표 */
const TABLE_CACHE = new Map<string, TimeZoneTable>();

/** 시간대의 전이 표 (없는 이름이면 undefined) */
export function worldTimeZoneTable(id: string): TimeZoneTable | undefined {
  const cached = TABLE_CACHE.get(id);
  if (cached !== undefined) return cached;
  const record = WORLD_ZONES.find((item) => item[0] === id);
  if (record === undefined) return undefined;
  const [, , , , , , initialOffsetSeconds, offsets, encoded] = record;
  const transitions = decodeTransitions(offsets, encoded);
  const table = { id, initialOffsetSeconds, transitions, sources: WORLD_SOURCES };
  TABLE_CACHE.set(id, table);
  return table;
}

/** 시간대의 지금 표준시 오프셋 (초, 목록 표시용) */
export function currentStandardOffsetSeconds(id: string): number | undefined {
  const table = worldTimeZoneTable(id);
  return table === undefined ? undefined : standardOffsetSecondsAt(CURRENT_STANDARD_INSTANT, table);
}
