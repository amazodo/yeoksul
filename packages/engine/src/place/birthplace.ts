/**
 * 국내 출생지 검색 (FR-IN-04, T1.7).
 * 기상청 동네예보 지점 좌표(DV-D30)의 시·군·구와, 그것을 묶은 시·도와 시(places.ts)에서 이름으로 찾아 경도를 넘긴다.
 * 검색어를 빈칸으로 나눈 낱말이 모두 시·도(또는 옛 이름·줄임말) 또는 시·군·구 이름에 들어 있어야 한다.
 */
import { PLACE_TABLE } from '../generated/place-table';
import type { DomesticBirthPlace } from '../types';
import { PLACES, type PlaceEntry } from './places';

export type { PlaceEntry } from './places';

/** 검색 결과 기본 최대 개수 */
export const DEFAULT_PLACE_SEARCH_LIMIT = 20;

/**
 * 시·도의 옛 이름·줄임말 (이름에 그대로 들어 있지 않은 것만).
 * 전남광주통합특별시는 옛 광주광역시와 전라남도를 합친 곳이다 (DV-D30 2026년 2분기 반영).
 */
const PROVINCE_ALIASES: Readonly<Record<string, readonly string[]>> = {
  충청북도: ['충북'],
  충청남도: ['충남'],
  경상북도: ['경북'],
  경상남도: ['경남'],
  전북특별자치도: ['전라북도'],
  전남광주통합특별시: ['전라남도', '광주광역시'],
  강원특별자치도: ['강원도'],
  제주특별자치도: ['제주도'],
};

/** 시·군·구의 옛 이름 (표의 이름과 똑같이 친 것으로 본다) */
const DISTRICT_ALIASES: Readonly<Record<string, readonly string[]>> = {
  광주: ['광주광역시', '광주시'],
};

/** 낱말이 들어맞은 정도: 작을수록 앞에 둔다. 시·도 이름을 앞부터 치면 시·도 전체가 먼저다 (부산 → 부산광역시) */
const MATCH_RANK = {
  wholeProvince: 0,
  districtExact: 0,
  districtPrefix: 1,
  districtContains: 2,
  province: 3,
} as const;

/** 시·도 낱말 끝의 '시'·'도'는 떼고도 본다 (서울시 → 서울, 제주도 → 제주) */
const PROVINCE_SUFFIX = /[시도]$/;

/** 시·도 낱말로 볼 최소 길이 (끝 글자를 뗀 뒤) */
const MIN_PROVINCE_TERM_LENGTH = 2;

/** 비교용 정규화: NFC, 빈칸 제거 */
function compact(text: string): string {
  return text.normalize('NFC').replace(/\s+/g, '');
}

/** 낱말이 시·도 이름·옛 이름에 들어 있는지 */
function matchesProvince(province: string, token: string): boolean {
  const stripped = token.replace(PROVINCE_SUFFIX, '');
  const candidates =
    stripped.length >= MIN_PROVINCE_TERM_LENGTH && stripped !== token ? [token, stripped] : [token];
  const names = [province, ...(PROVINCE_ALIASES[province] ?? [])];
  return candidates.some((candidate) => names.some((name) => name.includes(candidate)));
}

/** 낱말이 시·군·구 이름에 들어맞은 순위 (안 맞으면 undefined) */
function districtRank(district: string, token: string): number | undefined {
  const names = [...district.split(' '), compact(district), ...(DISTRICT_ALIASES[district] ?? [])];
  if (names.includes(token)) return MATCH_RANK.districtExact;
  if (names.some((name) => name.startsWith(token))) return MATCH_RANK.districtPrefix;
  return names.some((name) => name.includes(token)) ? MATCH_RANK.districtContains : undefined;
}

/** 시·도 전체의 이름을 앞부터 쳤을 때의 순위 (아니면 undefined) */
function wholeProvinceRank(province: string, token: string): number | undefined {
  const named = token.length >= MIN_PROVINCE_TERM_LENGTH && province.startsWith(token);
  return named ? MATCH_RANK.wholeProvince : undefined;
}

/** 낱말 하나의 순위 (안 맞으면 undefined) */
function tokenRank({ district, province }: PlaceEntry, token: string): number | undefined {
  const rank =
    district === null ? wholeProvinceRank(province, token) : districtRank(district, token);
  if (rank !== undefined) return rank;
  return matchesProvince(province, token) ? MATCH_RANK.province : undefined;
}

/** 모든 낱말이 맞으면 순위 합, 하나라도 안 맞으면 undefined */
function placeScore(place: PlaceEntry, tokens: readonly string[]): number | undefined {
  let total = 0;
  for (const token of tokens) {
    const rank = tokenRank(place, token);
    if (rank === undefined) return undefined;
    total += rank;
  }
  return total;
}

/**
 * 이름으로 출생지를 찾는다. 순서: 맞은 정도(시·도 이름 앞부분, 시·군·구 이름 일치 > 앞부분 일치 > 포함 > 시·도만 일치),
 * 같으면 시·도 전체 먼저, 그다음 행정구역코드 순 (구가 있는 시는 그 구들보다 앞).
 */
export function searchPlaces(
  query: string,
  limit: number = DEFAULT_PLACE_SEARCH_LIMIT,
): PlaceEntry[] {
  const tokens = query
    .normalize('NFC')
    .trim()
    .split(/\s+/)
    .filter((token) => token !== '');
  if (tokens.length === 0) return [];
  const scored: { place: PlaceEntry; score: number }[] = [];
  for (const place of PLACES) {
    const score = placeScore(place, tokens);
    if (score !== undefined) scored.push({ place, score });
  }
  scored.sort(
    (a, b) =>
      a.score - b.score ||
      Number(a.place.district !== null) - Number(b.place.district !== null) ||
      a.place.code.localeCompare(b.place.code),
  );
  return scored.slice(0, Math.max(0, limit)).map((entry) => entry.place);
}

/** 행정구역코드로 출생지를 찾는다 */
export function findPlaceByCode(code: string): PlaceEntry | undefined {
  return PLACES.find((place) => place.code === code);
}

/** 모든 출생지 (행정구역코드 순) */
export function allPlaces(): readonly PlaceEntry[] {
  return PLACES;
}

/** 검색 결과를 사주 계산 입력의 출생지로. 넓게 골랐으면 동서 끝까지의 경도도 넘긴다 */
export function birthPlaceOf(place: PlaceEntry): DomesticBirthPlace {
  const { label: name, longitude, longitudeReach } = place;
  const birthPlace = { region: 'KR', name, longitude } as const;
  return longitudeReach === 0 ? birthPlace : { ...birthPlace, longitudeReach };
}

/** 좌표 표의 원본 파일 이름 (출처 표시용) */
export const PLACE_TABLE_SOURCE = PLACE_TABLE.source;
