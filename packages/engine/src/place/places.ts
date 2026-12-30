/**
 * 출생지 목록 (FR-IN-04, T1.7·T18.10): 기상청 좌표 표(DV-D30)의 시·도와 시·군·구에,
 * 구까지 몰라도 고를 수 있게 구가 있는 시(수원시 등)와 옛 광주광역시를 더한다.
 * 넓게 고르는 곳의 좌표는 그 안 시·군·구의 가운데로 잡는다. 어디서 태어났든 어긋남이 가장 작다.
 */
import { PLACE_TABLE } from '../generated/place-table';

/** 출생지 한 곳 */
export interface PlaceEntry {
  /** 행정구역코드 10자리 (구가 있는 시는 구 코드의 앞 네 자리에 0을 채운 것) */
  readonly code: string;
  /** 시·도 (예: 경기도) */
  readonly province: string;
  /** 시·군·구 (예: 수원시 장안구). 구까지 고르지 않은 시는 '수원시', 시·도 전체는 null */
  readonly district: string | null;
  /** 표시 이름 (예: 경기도 수원시 장안구) */
  readonly label: string;
  /** 동경(도). 넓게 고르는 곳은 그 안의 가운데 */
  readonly longitude: number;
  /** 북위(도) */
  readonly latitude: number;
  /** 가운데에서 그 안의 동서 끝 시·군·구까지의 경도(도). 시·군·구 한 곳이면 0 */
  readonly longitudeReach: number;
}

/** 시·군·구 한 곳 */
type DistrictEntry = PlaceEntry & { readonly district: string };

/** 구가 있는 시의 코드에서 구끼리 같은 앞자리 */
const CITY_CODE_DIGITS = 4;

/** 행정구역코드 자릿수 */
const PLACE_CODE_DIGITS = 10;

/** 좌표의 소수 자릿수 (좌표 표와 같다) */
const COORDINATE_DIGITS = 6;

/** 울릉군: 뭍에서 2도 넘게 떨어져, 경상북도의 가운데를 잡을 때 뺀다 */
export const ULLEUNG_CODE = '4794000000';

/** 옛 광주광역시: 전남광주통합특별시로 합쳐져 표에 없지만 그 이름으로 태어난 사람이 많다 */
const FORMER_GWANGJU = {
  code: '1220000000',
  province: '전남광주통합특별시',
  district: '광주',
  memberCodes: ['1221000000', '1224000000', '1227000000', '1230000000', '1233000000'],
} as const;

/** 좌표 표의 자릿수로 맞춘다 */
function roundCoordinate(value: number): number {
  return Number(value.toFixed(COORDINATE_DIGITS));
}

/** 가장 작은 값과 큰 값의 가운데 */
function middleOf(values: readonly number[]): number {
  const ends = [Math.min(...values), Math.max(...values)];
  return roundCoordinate(ends.reduce((sum, end) => sum + end) / ends.length);
}

/** 그 안 시·군·구의 가운데와, 가운데에서 동서 끝까지의 경도 */
function extentOf(members: readonly PlaceEntry[]) {
  const longitudes = members.map((member) => member.longitude);
  const longitude = middleOf(longitudes);
  const reach = Math.max(...longitudes.map((value) => Math.abs(value - longitude)));
  const latitude = middleOf(members.map((member) => member.latitude));
  return { longitude, latitude, longitudeReach: roundCoordinate(reach) };
}

/** 표의 시·군·구 */
const DISTRICTS: readonly DistrictEntry[] = PLACE_TABLE.places
  .filter(([, , district]) => district !== '')
  .map(([code, province, district, longitude, latitude]) => ({
    code,
    province,
    district,
    label: `${province} ${district}`,
    longitude,
    latitude,
    longitudeReach: 0,
  }));

/** 표의 시·도: 시·군·구가 있으면 그 가운데, 없으면(세종) 표의 좌표 */
const PROVINCES: readonly PlaceEntry[] = PLACE_TABLE.places
  .filter(([, , district]) => district === '')
  .map(([code, province, , longitude, latitude]) => {
    const members = DISTRICTS.filter(
      (place) => place.province === province && place.code !== ULLEUNG_CODE,
    );
    const own = { longitude, latitude, longitudeReach: 0 };
    const extent = members.length === 0 ? own : extentOf(members);
    return { code, province, district: null, label: province, ...extent };
  });

/** 구가 있는 시 (예: 경기도 수원시). 표에는 '수원시 장안구'처럼 구만 있다 */
function citiesWithDistricts(): PlaceEntry[] {
  const groups = new Map<string, DistrictEntry[]>();
  for (const place of DISTRICTS) {
    if (!place.district.includes(' ')) continue;
    const code = place.code.slice(0, CITY_CODE_DIGITS).padEnd(PLACE_CODE_DIGITS, '0');
    groups.set(code, [...(groups.get(code) ?? []), place]);
  }
  return [...groups].flatMap(([code, members]) => {
    const [first] = members;
    if (first === undefined) return [];
    const district = first.district.slice(0, first.district.indexOf(' '));
    const label = `${first.province} ${district}`;
    return [{ code, province: first.province, district, label, ...extentOf(members) }];
  });
}

/** 옛 광주광역시 */
function formerGwangju(): PlaceEntry {
  const { memberCodes, ...place } = FORMER_GWANGJU;
  const members = DISTRICTS.filter(({ code }) => memberCodes.some((member) => member === code));
  return { ...place, label: `${place.province} ${place.district}`, ...extentOf(members) };
}

/** 고를 수 있는 모든 출생지 (행정구역코드 순) */
export const PLACES: readonly PlaceEntry[] = [
  ...PROVINCES,
  ...DISTRICTS,
  ...citiesWithDistricts(),
  formerGwangju(),
].sort((a, b) => a.code.localeCompare(b.code));
